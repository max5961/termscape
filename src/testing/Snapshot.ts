import path from "node:path";
import fs from "node:fs";
import type { RuntimeSetup } from "../Types.js";
import { confirmMessage, stripEnd, type _RecursiveRequired } from "../util.js";
import { TestRootElement } from "./TestRoot.js";
import { Frames } from "./Frames.js";
import { Ansi } from "../core/Ansi.js";

export namespace Snapshot {
    type ConfigSetup = {
        path: {
            src: {
                root: string;
                creator: string;
            };
            build: {
                root: string;
                creator: string;
            };
        };
        extension?: FileExtension;
        replay?: {
            type: "static" | "interactive" | "none";
            nextKey?: string;
            prevKey?: string;
            quitKey?: string;
            interactiveClearBetweenFrames?: boolean;
        };
    };

    export type Config = _RecursiveRequired<ConfigSetup> & {
        path: {
            src: {
                cases: string;
                frames: string;
                archive: string;
            };
            build: {
                cases: string;
            };
        };
    };

    const FrameExtension = {
        Actual: ".actual",
        Expected: ".expected",
    } as const;

    export type FrameExtension = (typeof FrameExtension)[keyof typeof FrameExtension];
    type Command = "create" | "test" | "sync" | "refresh";
    type FileExtension = ".js" | ".ts";
    type CaseData = {
        category: string;
        test: string;
    };

    type TestSetup = RuntimeSetup &
        CaseData & { initStdout?: { rows: number; columns: number } };

    type RunCaseOpts = { getFileStemOnly: boolean };
    type Result = { stem: string; pass: boolean; skipped: boolean };

    export async function run(config: ConfigSetup): Promise<Runner> {
        const cli: Record<string, Command> = {
            ["--test"]: "test",
            ["--create"]: "create",
            ["--sync"]: "sync",
            ["--refresh"]: "refresh",
        };
        const command: Command | undefined = cli[process.argv[2]];

        const runner = new Runner(config, command);
        if (command === "create") {
            await runner.create();
        } else if (command === "test") {
            await runner.test();
        } else if (command === "sync") {
            await runner.sync();
        } else if (command === "refresh") {
            await runner.refresh();
        }

        return runner;
    }

    function createCreate(skip: boolean) {
        return function create(setup: TestSetup, cb: (root: TestRootElement) => unknown) {
            return async function (config: Config, opts?: RunCaseOpts) {
                setup.category = setup.category.trim();
                setup.test = setup.test.trim();

                const fileStem = getFileStem(setup.category, setup.test);
                const frames = new Frames(config, fileStem);

                if (opts?.getFileStemOnly) {
                    return { fileStem, frames, skipped: skip };
                }

                const root = new TestRootElement(setup, frames);
                cb(root);
                await root.exited;

                return { frames, fileStem, skipped: skip };
            };
        };
    }

    export const create = createCreate(false);
    export const skip = { create: createCreate(true) } as const;

    function getFileStem(category: string, test: string) {
        const convert = (s: string) => s.split(" ").join("-").toLowerCase();
        return `${convert(category)}.${convert(test)}`;
    }

    class Runner {
        private config!: Config;
        public readonly command: Command | undefined;

        constructor(config: ConfigSetup, command: Command) {
            this.createConfig(config);
            this.command = command;
        }

        public async create() {
            const { frames, fileStem } = await this.runCase(
                this.config.path.build.creator,
            );

            await frames.replay();
            const yes = await confirmMessage(`Port test case "${fileStem}"?`);
            if (!yes) return;

            frames.writeToFile(".expected");
            const contents = fs.readFileSync(this.config.path.src.creator, "utf-8");
            fs.writeFileSync(
                path.join(this.config.path.src.cases, fileStem + this.config.extension),
                contents,
                "utf-8",
            );
        }

        public async test() {
            const map = await this.getCurrentStemMap();
            this.checkForFileNameMismatches(map);
            const results = await this.getTestResults(map);
            this.printResults(results);
        }

        public async refresh() {
            const yes = await confirmMessage(
                "This will regenerate all test case files and expected frames.\n" +
                    "Intended for metadata changes or changes to snapshot file formatting.\n" +
                    "Ensure all test behavior is correct before proceeding.\n\n" +
                    "Continue?",
            );
            if (!yes) return;

            const map = await this.getCurrentStemMap();
            for (const stem in map) {
                const { frames } = await this.runCase(
                    path.join(this.config.path.build.cases, map[stem] + ".js"),
                );

                frames.writeToFile(".actual");
                frames.writeToFile(".expected");
            }
        }

        public async sync() {
            const map = await this.getCurrentStemMap();
            const stems = Object.keys(map);

            for (const stem of stems) {
                if (stem === map[stem]) continue;

                console.log(`${stem} => ${map[stem]}`);

                const caseTarget = path.join(
                    this.config.path.src.cases,
                    stem + this.config.extension,
                );
                const destTarget = path.join(
                    this.config.path.src.cases,
                    map[stem] + this.config.extension,
                );

                if (fs.existsSync(caseTarget)) {
                    fs.renameSync(caseTarget, destTarget);
                }

                const frameTarget = path.join(this.config.path.src.frames, stem);
                const frameDest = path.join(this.config.path.src.frames, map[stem]);

                if (fs.existsSync(frameTarget + FrameExtension.Expected)) {
                    fs.renameSync(
                        frameTarget + FrameExtension.Expected,
                        frameDest + FrameExtension.Expected,
                    );
                }
                if (fs.existsSync(frameTarget + FrameExtension.Actual)) {
                    fs.renameSync(
                        frameTarget + FrameExtension.Actual,
                        frameDest + FrameExtension.Actual,
                    );
                }
            }

            const currentStems = new Set(this.getSrcCaseStems());
            fs.readdirSync(this.config.path.src.frames)
                .filter((f) => {
                    let stem = stripEnd(f, FrameExtension.Expected);
                    stem = stripEnd(stem, FrameExtension.Actual);
                    return !currentStems.has(stem);
                })
                .forEach((f) => {
                    fs.rmSync(path.join(this.config.path.src.frames, f));
                });
        }

        public async inspect<T extends string = string>(
            fileStem: T,
            ext: Snapshot.FrameExtension,
        ) {
            const frames = Frames.fromFile(ext, this.config, fileStem);
            frames.writeToFile(".actual");
            await frames.replay({ override: true });
        }

        public generateCaseNameDeclarationFile() {
            const frames = fs.readdirSync(this.config.path.src.frames);
            // prettier-ignore
            let contents = 
                "// prettier-ignore\n" + 
                "export type CaseNames = \n"

            const set = new Set<string>(
                frames.map((f) => {
                    f = stripEnd(f, FrameExtension.Actual);
                    f = stripEnd(f, FrameExtension.Expected);
                    return f;
                }),
            );
            [...set.values()].forEach((f, i) => {
                contents += `    "${f}"${i === set.size - 1 ? ";" : " |"}\n`;
            });

            const fpath = path.join(this.config.path.src.root, "case-names.d.ts");
            if (!fs.existsSync(fpath) || fs.readFileSync(fpath, "utf-8") !== contents) {
                fs.writeFileSync(fpath, contents, "utf-8");
            }
        }

        private async runCase(fpath: string, opts?: RunCaseOpts) {
            const exp = await import(fpath);
            const run = exp.default as ReturnType<typeof Snapshot.create>;
            return await run(this.config, opts);
        }

        private getSrcCaseStems() {
            return fs
                .readdirSync(this.config.path.src.cases)
                .map((f) => stripEnd(f, this.config.extension))
                .sort();
        }

        private async getCurrentStemMap() {
            const srcStems = this.getSrcCaseStems();
            const nextStemsSet = new Set<string>();
            const srcStemsSet = new Set<string>();

            const map: Record<string, string> = {};
            for (const stem of srcStems) {
                const { fileStem: nextStem } = await this.runCase(
                    path.join(this.config.path.build.cases, stem + ".js"),
                    { getFileStemOnly: true },
                );

                map[stem] = nextStem;

                const file = stem + this.config.extension;
                if (nextStemsSet.has(nextStem)) {
                    const collision =
                        Object.keys(map).find(
                            (key) => map[key] === nextStem && stem !== key,
                        ) + this.config.extension;

                    throw new Error(
                        `Test name collision: "${file}" and "${collision}" resolve to "${nextStem}"`,
                    );
                }
                if (srcStemsSet.has(stem)) {
                    throw new Error(
                        `Test name collision: ${file} resolves to ${nextStem}.  "${nextStem}${this.config.extension}" already exists.`,
                    );
                }

                nextStemsSet.add(nextStem);
                srcStemsSet.add(stem);
            }

            return map;
        }

        private checkForFileNameMismatches(map: Record<string, string>) {
            for (const stem in map) {
                if (map[stem] === stem) continue;
                console.warn(
                    Ansi.color.yellow + "Filename does not match its test metadata",
                );
                console.warn(`  Filename: ${stem}${this.config.extension}`);
                console.warn(`  Metadata: ${map[stem]}`);
                console.warn(`  Run --sync to synchronize file names\n${Ansi.reset}`);
            }
        }

        private async getTestResults(map: Record<string, string>) {
            const results = [] as Result[];

            for (const stem in map) {
                const fpath = path.join(this.config.path.build.cases, stem + ".js");
                const { frames, skipped } = await this.runCase(fpath);

                if (!skipped) {
                    frames.writeToFile(".actual");
                }

                const r: Result = {
                    stem: map[stem],
                    pass: !skipped && this.compareFrames(stem),
                    skipped,
                };
                results.push(r);

                if (skipped) {
                    console.log(
                        `  ${Ansi.color.yellow}󰈑 ${Ansi.effects.strikethrough}${r.stem}${Ansi.reset + Ansi.color.yellow} [skipped]${Ansi.reset}`,
                    );
                    continue;
                }

                const ansi = r.pass ? Ansi.color.green : Ansi.color.red;
                const sym = r.pass ? "✔" : "✗";
                console.log(`  ${ansi}${sym} ${r.stem}${Ansi.reset}`);
            }

            return results;
        }

        private compareFrames(stem: string) {
            const actual = path.join(
                this.config.path.src.frames,
                stem + FrameExtension.Actual,
            );
            const expected = path.join(
                this.config.path.src.frames,
                stem + FrameExtension.Expected,
            );

            return (
                fs.readFileSync(actual, "utf-8") === fs.readFileSync(expected, "utf-8")
            );
        }

        private printResults(results: Result[]) {
            const count = {
                pass: [] as string[],
                fail: [] as string[],
                skipped: [] as string[],
            };

            results.forEach((r) => {
                if (r.skipped) {
                    count.skipped.push(r.stem);
                    return;
                }

                if (r.pass) count.pass.push(r.stem);
                else count.fail.push(r.stem);
            });

            // PRINT FAILED TESTS BEFORE FINAL COUNT
            if (count.fail.length) {
                console.log(
                    `\n  ${Ansi.color.red}Failed [${count.fail.length}]${Ansi.reset}`,
                );
                count.fail.forEach((file) =>
                    console.error(`    ${Ansi.color.red}• ${file}${Ansi.reset}`),
                );
            }

            if (count.skipped.length) {
                console.log(
                    `\n  ${Ansi.color.yellow}Skipped [${count.skipped.length}]${Ansi.reset}`,
                );
                count.skipped.forEach((file) =>
                    console.warn(`    ${Ansi.color.yellow}• ${file}${Ansi.reset}`),
                );
            }

            // PRINT FINAL RESULTS LAST
            console.log(
                `\n  ${Ansi.color.green}Passed [${count.pass.length}/${count.fail.length + count.pass.length}]${Ansi.reset}`,
            );

            process.exitCode = !count.fail.length ? 0 : 1;
        }

        private createConfig(c: ConfigSetup) {
            this.config = {
                path: {
                    build: {
                        root: path.resolve(c.path.build.root),
                        creator: path.resolve(c.path.build.creator),
                        cases: path.resolve(path.join(c.path.build.root, "cases")),
                    },
                    src: {
                        root: path.resolve(c.path.src.root),
                        creator: path.resolve(c.path.src.creator),
                        cases: path.resolve(path.join(c.path.src.root, "cases")),
                        frames: path.resolve(path.join(c.path.src.root, "frames")),
                        archive: path.resolve(path.join(c.path.src.root, ".archive")),
                    },
                },
                extension: c.extension ?? ".ts",
                replay: {
                    type: c.replay?.type ?? "none",
                    nextKey: c.replay?.nextKey ?? "n",
                    prevKey: c.replay?.prevKey ?? "p",
                    quitKey: c.replay?.quitKey ?? "q",
                    interactiveClearBetweenFrames:
                        c.replay?.interactiveClearBetweenFrames ?? true,
                },
            };

            fs.mkdirSync(this.config.path.src.root, { recursive: true });
            fs.mkdirSync(this.config.path.src.cases, { recursive: true });
            fs.mkdirSync(this.config.path.src.frames, { recursive: true });
            fs.mkdirSync(this.config.path.src.archive, { recursive: true });
        }
    }
}
