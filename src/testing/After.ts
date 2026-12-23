import path from "node:path";
import fs from "node:fs";
import type { CaseMetaData, SnapshotConfig } from "./types.js";
import type { TestRootElement } from "./TestRoot.js";
import { confirmMessage } from "../util.js";
import { Ansi } from "../core/Ansi.js";

export class After {
    private readonly frames: string[];
    private readonly config: SnapshotConfig;
    private readonly caseMetaData: CaseMetaData;
    private readonly sourceFile: string;

    constructor(
        frames: string[],
        ...[setup, config, sourceFile]: ConstructorParameters<typeof TestRootElement>
    ) {
        this.frames = frames;
        this.config = config;
        this.sourceFile = sourceFile;
        this.caseMetaData = { category: setup.category, name: setup.name };
        this.caseMetaData.name.trim();
        this.caseMetaData.category.trim();
    }

    public async run() {
        // check for replay settings and handle replay.  If no flags, assume the
        // user still wants to replay
        const isTesting = this.config.command && this.config.command !== "create-case";
        if (!isTesting && this.config.replayAfter.type !== "none") {
            if (this.config.replayAfter.type === "interactive") {
                await this.replayInteractive();
            }
            if (this.config.replayAfter.type === "static") {
                this.replayStatic();
            }
        }

        if (this.config.command === "create-case") {
            this.createCase();
        }

        if (this.config.command === "test-cases") {
            this.writeFramesToSnapshotFile(".actual");
        }

        if (this.config.command === "refresh-cases" && fs.existsSync(this.sourceFile)) {
            this.writeFramesToSnapshotFile(".actual");
            this.writeFramesToSnapshotFile(".expected");

            fs.renameSync(
                this.sourceFile,
                path.join(
                    this.config.path.source.cases,
                    this.caseName + this.config.sourceType,
                ),
            );
        }
    }

    private __c: undefined | string;
    private get caseName() {
        if (this.__c) return this.__c;

        const convert = (s: string) => s.split(" ").join("-").toLowerCase();
        const category = convert(this.caseMetaData.category);
        const name = convert(this.caseMetaData.name);
        this.__c = `${category}.${name}`;
        return this.__c;
    }

    private static FrameSeparator = "\n" + "[FRAME_SEPARATOR]--".padStart(80, "-") + "\n";

    private async createCase() {
        const yes = await confirmMessage(`Port test case [${this.caseName}]?`);
        if (!yes) {
            return console.log(`Not creating case for [${this.caseName}]`);
        }
        this.writeFramesToSnapshotFile(".expected");
        this.copyFileToCases(this.config.path.source.creator);
        console.log(`[${this.caseName}] created`);
    }

    private writeFramesToSnapshotFile(ext: ".actual" | ".expected") {
        const contents = this.frames.join(After.FrameSeparator);
        const fpath = path.join(this.config.path.source.frames, this.caseName + ext);

        fs.rmSync(fpath, { force: true });
        fs.writeFileSync(fpath, contents, "utf-8");
        // opening in an editor and saving could introduce extra hidden characters which would make strict equality checking fail, so make readonly
        fs.chmodSync(fpath, 0o444);
    }

    private copyFileToCases(pathToFileToCopy: string) {
        const contents = fs.readFileSync(pathToFileToCopy, "utf-8");
        const destpath = path.join(
            this.config.path.source.cases,
            this.caseName + this.config.sourceType,
        );
        fs.writeFileSync(destpath, contents, "utf-8");
    }

    private async replayInteractive() {
        const next = this.config.replayAfter.nextKey;
        const prev = this.config.replayAfter.prevKey;
        const quit = this.config.replayAfter.quitKey;

        process.stdout.write(
            `Interactive replay mode\n  [${next}]       next frame\n  [${prev}]       previous frame\n  [${quit}]       quit\n  [any key] start replay\n`,
        );

        return new Promise<void>((res) => {
            let i = -1;
            const handleData = (buf: Buffer) => {
                const key = buf.toString();
                if (key === quit || buf[0] === 3) {
                    return exit();
                }

                const prevIdx = i;
                const dx = key === next ? +1 : key === prev ? -1 : 0;
                i = Math.max(0, i + dx);
                i = Math.min(i, this.frames.length - 1);

                // prevent being allowed to reprint the same frame
                if (prevIdx === i) return;

                const frame = this.frames[i];
                if (frame) {
                    if (this.config.replayAfter.interactiveClearBetweenFrames) {
                        console.clear();
                    }
                    this.printFrame(frame, i + 1, { lastFrame: false });
                }
            };

            const exit = () => {
                process.stdin.setRawMode(true);
                process.stdin.off("data", handleData);
                process.stdin.pause();
                process.stdout.write("\n");
                process.stdout.write(Ansi.cursor.show);
                res();
            };

            process.stdout.write(Ansi.cursor.hide);
            process.stdin.resume();
            process.stdin.setRawMode(true);
            process.stdin.on("data", handleData);
        });
    }

    private replayStatic() {
        this.frames.forEach((frame, i) => {
            this.printFrame(frame, i + 1, { lastFrame: i === this.frames.length - 1 });
        });
    }

    private printFrame(frame: string, frameIdx: number, opts = { lastFrame: false }) {
        const line = "\n" + "─".repeat(process.stdout.columns) + "\n";

        let output = `${line}Frame ${frameIdx} / ${this.frames.length}  │  `;
        output += `${this.caseMetaData.category} ⇛ ${this.caseMetaData.name}`;
        output += `${line}${frame}`;

        if (opts.lastFrame) {
            output += "\n";
        }

        process.stdout.write(output);
    }
}
