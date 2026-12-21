import fs from "node:fs";
import path from "node:path";

export type AfterConfig = {
    testName?: string;
    suiteName?: string;
    write?: "actual" | "expected";
    replay?:
        | "static"
        | "interactive"
        | {
              type: "static" | "interactive";
              nextKey?: string;
              prevKey?: string;
              quitKey?: string;
          };
    compareReplay?: boolean;

    // would need a separate function outside the scope of TestRootElement.after to
    // handle this so that you could examine snapshots without creating a TestRootElement
    // and for comparative replay
    // replaySource?: "actual" | "expected";
};

export class After {
    private readonly frames: string[];
    private readonly config: AfterConfig;

    constructor(frames: string[], config: AfterConfig) {
        this.frames = frames;
        this.config = config;
    }

    private static Frame = "\n$$$$FRAME$$$$\n";

    public run() {
        this.handleReplay();
    }

    private handleReplay() {
        if (!this.config.replay) return;
        const replayType =
            typeof this.config.replay === "object"
                ? this.config.replay.type
                : this.config.replay;
        return replayType === "static"
            ? this.handleStaticReplay()
            : this.handleInteractiveReplay();
    }

    private handleStaticReplay() {
        this.frames.forEach((frame, i) => {
            this.printFrame(frame, i + 1, { lastFrame: i === this.frames.length - 1 });
        });
    }

    private handleInteractiveReplay() {
        let nextKey = "n";
        let prevKey = "p";
        let quitKey = "q";

        if (typeof this.config.replay === "object") {
            nextKey = this.config.replay.nextKey ?? nextKey;
            prevKey = this.config.replay.prevKey ?? prevKey;
            quitKey = this.config.replay.quitKey ?? quitKey;
        }

        process.stdout.write(
            `Interactive replay mode.\n  [${nextKey}]       next frame\n  [${prevKey}]       previous frame\n  [${quitKey}]       quit\n  [any key] start replay\n`,
        );

        let i = -1;
        const handleData = (buf: Buffer) => {
            const key = buf.toString();
            if (key === quitKey || buf[0] === 3) {
                process.stdout.write("\n");
                process.exit();
            }

            const prevIdx = i;
            const dx = key === nextKey ? +1 : key === prevKey ? -1 : 0;
            i = Math.max(0, i + dx);
            i = Math.min(i, this.frames.length - 1);

            // prevent being allowed to reprint the same frame
            if (prevIdx === i) return;

            const frame = this.frames[i];
            if (frame) {
                this.printFrame(frame, i + 1, { lastFrame: false });
            }
        };

        process.stdin.setRawMode(true);
        process.stdin.on("data", handleData);
    }

    private printFrame(frame: string, frameIdx: number, opts = { lastFrame: false }) {
        const line = "\n" + "─".repeat(process.stdout.columns) + "\n";

        let output = `${line}Frame ${frameIdx} / ${this.frames.length} ↓`;
        if (this.config.suiteName) {
            output += ` SUITE: '${this.config.suiteName}'`;
        }
        if (this.config.testName) {
            output += ` ⇛ TEST: '${this.config.testName}'`;
        }
        output += `${line}${frame}`;

        if (opts.lastFrame) {
            output += "\n";
        }

        process.stdout.write(output);
    }

    private writeFile(
        suiteName: undefined | string,
        testName: string,
        extension: string,
    ) {
        const contents = this.frames.join(After.Frame);

        // ensure snapshots directory exists
        const snapshots = path.join(process.cwd(), "snapshots");
        fs.mkdirSync(snapshots, { recursive: true });

        // suiteName and testName are always snake_case
        // suite name is always uppercase (if provided)
        suiteName = suiteName?.split(" ").join("_").toUpperCase();
        // testName is always lowercase
        testName = testName.split(" ").join("_").toLowerCase();

        const fileName = `${suiteName ? suiteName + "_" : ""}${testName}.${extension}`;
        const fpath = `${snapshots}/${fileName}`;
        fs.writeFileSync(fpath, contents, "utf8");
    }
}
