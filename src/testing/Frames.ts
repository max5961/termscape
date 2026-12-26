import path from "node:path";
import fs from "node:fs";
import { Snapshot } from "./Snapshot.js";
import { Ansi } from "../core/Ansi.js";

const FRAME_SEPARATOR = "\n" + "[FRAME_SEPARATOR]--".padStart(80, "-") + "\n";

export class Frames {
    private readonly frames: string[];
    private readonly config: Snapshot.Config;
    private readonly fileStem: string;

    constructor(config: Snapshot.Config, fileStem: string) {
        this.frames = [];
        this.config = config;
        this.fileStem = fileStem;
    }

    public static fromFile(
        ext: Snapshot.FrameExtension,
        ...[config, fileStem]: ConstructorParameters<typeof Frames>
    ) {
        const frames = new Frames(config, fileStem);
        const contents = fs.readFileSync(frames.getFilePath(ext), "utf-8");
        frames.frames.push(...contents.split(FRAME_SEPARATOR));
        return frames;
    }

    private getFilePath(ext: Snapshot.FrameExtension) {
        return path.join(this.config.path.src.frames, this.fileStem + ext);
    }

    public push(frame: string) {
        if (frame !== this.frames[this.frames.length - 1]) {
            this.frames.push(frame);
        }
    }

    public writeToFile(ext: Snapshot.FrameExtension) {
        const contents = this.frames.join(FRAME_SEPARATOR);
        const fpath = this.getFilePath(ext);

        fs.rmSync(fpath, { force: true });
        fs.writeFileSync(fpath, contents, "utf-8");
        fs.chmodSync(fpath, 0o444);
        // make readonly - saving in an editor can introduce extra hidden characters
        // that break equality checks
    }

    public async replay(opts = { override: false }) {
        if (this.config.replay.type === "interactive") {
            return this.replayInteractive();
        } else if (this.config.replay.type === "static" || opts.override) {
            return this.replayStatic();
        }
    }

    private replayStatic() {
        this.frames.forEach((_, i) => {
            this.printFrame(i);
            if (i === this.frames.length - 1) {
                process.stdout.write("\n");
            }
        });
    }

    private async replayInteractive() {
        const next = this.config.replay.nextKey;
        const prev = this.config.replay.prevKey;
        const quit = this.config.replay.quitKey;

        process.stdout.write(`Interactive replay mode\n`);
        process.stdout.write(`  [${next}]        next frame\n`);
        process.stdout.write(`  [${prev}]        previous frame\n`);
        process.stdout.write(`  [${quit}]        quit\n`);
        process.stdout.write(`  [any key]  start replay\n`);

        await new Promise<void>((res) => {
            let i = -1;
            const handleData = (buf: Buffer) => {
                const s = buf.toString();
                if (buf[0] === 3 || s === quit) {
                    process.stdout.write("\n");
                    process.stdout.write(Ansi.cursor.show);
                    process.stdin.pause();
                    process.stdin.setRawMode(false);
                    process.stdin.off("data", handleData);
                    res();
                }

                let j = i;
                if (s === next) j = Math.min(this.frames.length - 1, j + 1);
                if (s === prev) j = Math.max(0, j - 1);
                if (i === j) return;
                i = j;

                if (this.config.replay.interactiveClearBetweenFrames) {
                    console.clear();
                }
                this.printFrame(i);
            };

            process.stdout.write(Ansi.cursor.hide);
            process.stdin.resume();
            process.stdin.setRawMode(true);
            process.stdin.on("data", handleData);
        });
    }

    private printFrame(idx: number) {
        if (idx >= this.frames.length) return;

        const line = "\n" + "─".repeat(process.stdout.columns) + "\n";

        let output = `${line}Frame ${idx + 1} / ${this.frames.length}  │  `;
        output += `${this.fileStem}`;
        output += `${line}${this.frames[idx]}`;

        process.stdout.write(output);
    }
}
