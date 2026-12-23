import path from "node:path";
import fs from "node:fs";
import type { RunSnapshot, SnapshotConfig, SnapshotSetup, TestSetup } from "./types.js";
import { throwError } from "../core/Errors.js";
import { TestRootElement } from "./TestRoot.js";
import { Ansi } from "../core/Ansi.js";
import { confirmMessage } from "../util.js";

export class Snapshot {
    public static async run(config: SnapshotSetup) {
        const snapshot = new SnapshotEnv(config);
        await snapshot.execute();
    }

    public static create = (
        cb: (setupFn: (setup: TestSetup) => TestRootElement) => unknown,
    ) => {
        return (config: SnapshotConfig, sourcepath: string) => {
            let exited: Promise<void> | undefined;

            cb((setup) => {
                if (exited) {
                    throwError(() => "cannot call setup function more than once");
                }
                const root = new TestRootElement(setup, config, sourcepath);
                exited = root.exited;
                return root;
            });

            if (!exited) {
                throwError(() => "snapshot did not create a root");
            }

            return exited;
        };
    };
}

class SnapshotEnv {
    private readonly config: Readonly<SnapshotConfig>;

    constructor(config: SnapshotSetup) {
        this.config = this.defineConfig(config, process.argv[2]);
    }

    public async execute() {
        if (this.config.command === "create-case") {
            return await this.createSnapshot();
        }

        if (this.config.command === "test-cases") {
            return await this.testRunner();
        }

        if (this.config.command === "refresh-cases") {
            const yes = await confirmMessage(
                "This will regenerate all test case files and expected frames.\n" +
                    "Intended for metadata changes or changes to snapshot file formatting.\n" +
                    "Ensure all test behavior is correct before proceeding.\n\n" +
                    "Continue?",
            );

            if (yes) {
                return await this.testRunner();
            }
        }
    }

    private async createSnapshot() {
        const run = await import(this.config.path.build.creator);
        await run.default(this.config);
    }

    private async testRunner() {
        process.stdout.write("\n");

        this.clearFrameFiles(".actual");

        if (this.config.command === "refresh-cases") {
            this.clearFrameFiles(".expected");
        }

        const caseFiles = fs
            .readdirSync(this.config.path.build.cases, "utf-8")
            .filter((f) => f.endsWith(".js"));

        // Run each case file
        for (const f of caseFiles) {
            const fpath = path.join(this.config.path.build.cases, f);
            const sourcepath = path.join(
                this.config.path.source.cases,
                f.replace(/\.js$/, "") + this.config.sourceType,
            );

            const e = await import(fpath);
            const run = e.default as RunSnapshot;
            if (typeof run === "function") {
                await run(this.config, sourcepath);
            }
        }

        // After running the case files, we can now compare the actual vs expected
        // frames for each case
        const frames = fs
            .readdirSync(this.config.path.source.frames, { encoding: "utf-8" })
            .sort();

        const comparisons: Record<string, string[]> = {};
        for (const f of frames) {
            const name = f.replace(/\.(actual|expected)$/gm, "");
            comparisons[name] ??= [];
            comparisons[name].push(f);
        }

        // Ensure that each snapshot has a corresponding case file and vice versa.
        // If there are any files that need to be cleaned up they are put into .archive.
        for (const key in comparisons) {
            const hasNoCaseFile = !fs.existsSync(
                path.join(this.config.path.build.cases, `${key}.js`),
            );
            if (hasNoCaseFile) {
                console.warn(
                    `${Ansi.color.yellow}Case file missing for [${key}].  Moving snapshots to [${this.config.path.source.archive}]${Ansi.reset}`,
                );
                comparisons[key]?.forEach((f) => {
                    fs.renameSync(
                        path.join(this.config.path.source.frames, f),
                        path.join(this.config.path.source.archive, f),
                    );
                });
                delete comparisons[key];
                continue;
            }
        }

        // Compute results. Equality check contents of each comparison file
        const results = {
            pass: 0,
            fail: [] as string[],
            invalidCounts: new Set<string>(),
        };
        for (const key in comparisons) {
            const mapped = comparisons[key].map((file) => {
                return fs.readFileSync(
                    path.join(this.config.path.source.frames, file),
                    "utf-8",
                );
            });

            const invalid = mapped.length !== 2;
            if (invalid) {
                results.invalidCounts.add(key);
            }
            const pass = mapped.every((frame) => frame === mapped[0]);
            if (!invalid) {
                if (pass) ++results.pass;
                else results.fail.push(key);
            }

            const msg = `  ${pass ? Ansi.color.green : Ansi.color.red}${pass ? "✔" : "✗"} ${key}${Ansi.reset}`;
            const invalidmsg = `  ${Ansi.color.yellow + Ansi.effects.strikethrough}✗ ${key} [invalid]${Ansi.reset}`;

            console.log(invalid ? invalidmsg : msg);
        }

        // PRINT RESULTS
        console.log(`${Ansi.color.blue}\nResults${Ansi.reset}`);

        // print failed tests first
        if (results.fail.length) {
            console.log(
                `\n  ${Ansi.color.red}Failed [${results.fail.length}]${Ansi.reset}`,
            );
            results.fail.forEach((file) =>
                console.error(`    ${Ansi.color.red}• ${file}${Ansi.reset}`),
            );
        }

        // print warnings for invalid snapshot files
        if (results.invalidCounts.size) {
            console.log(Ansi.color.yellow + "\n  Warning" + Ansi.reset);
            [...results.invalidCounts.values()].forEach((t) => {
                console.warn(
                    `    ${Ansi.color.yellow}• Expected 2 frame files for [${t}] but received [${comparisons[t]?.length ?? 0}]${Ansi.reset}`,
                );
            });
        }

        // print final results last
        console.log(
            `\n  ${Ansi.color.green}Passed [${results.pass}/${results.fail.length + results.pass}]${Ansi.reset}`,
        );

        process.exitCode = !results.fail.length && !results.invalidCounts.size ? 0 : 1;
    }

    private defineConfig(setup: SnapshotSetup, flag: string): Readonly<SnapshotConfig> {
        const climap: Record<string, NonNullable<SnapshotConfig["command"]>> = {
            ["--create"]: "create-case",
            ["--test"]: "test-cases",
            ["--refresh"]: "refresh-cases",
        } as const;

        const config: SnapshotConfig = {
            command: climap[flag],
            path: {
                build: {
                    root: path.resolve(setup.path.build.root),
                    creator: path.resolve(setup.path.build.creator),
                    cases: path.resolve(path.join(setup.path.build.root, "cases")),
                    frames: path.resolve(path.join(setup.path.build.root, "frames")),
                },
                source: {
                    root: path.resolve(setup.path.source.root),
                    creator: path.resolve(setup.path.source.creator),
                    cases: path.resolve(path.join(setup.path.source.root, "cases")),
                    frames: path.resolve(path.join(setup.path.source.root, "frames")),
                    archive: path.resolve(path.join(setup.path.source.root, ".archive")),
                },
            },
            sourceType: setup.sourceType ?? ".ts",
            replayAfter: {
                type: setup.replayAfter?.type ?? "none",
                nextKey: setup.replayAfter?.nextKey ?? "n",
                prevKey: setup.replayAfter?.prevKey ?? "p",
                quitKey: setup.replayAfter?.quitKey ?? "q",
                interactiveClearBetweenFrames:
                    setup.replayAfter?.interactiveClearBetweenFrames ?? true,
            },
        };

        fs.mkdirSync(path.join(config.path.source.root), { recursive: true });
        fs.mkdirSync(path.join(config.path.source.root, "cases"), { recursive: true });
        fs.mkdirSync(path.join(config.path.source.root, "frames"), { recursive: true });
        fs.mkdirSync(path.join(config.path.source.root, ".archive"), { recursive: true });

        return config;
    }

    private clearFrameFiles(...args: (".actual" | ".expected")[]) {
        args.forEach((extension) => {
            fs.readdirSync(this.config.path.source.frames, "utf-8")
                .filter((f) => f.endsWith(extension))
                .forEach((f) =>
                    fs.rmSync(path.join(this.config.path.source.frames, f), {
                        recursive: true,
                    }),
                );
        });
    }
}
