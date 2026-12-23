// import fs from "node:fs";
// import path from "node:path";
//
// export type AfterConfig = {
//     category?: string;
//     name?: string;
//     port?: boolean;
//     replay?:
//         | "static"
//         | "interactive"
//         | "none"
//         | {
//               type: "static" | "interactive" | "none";
//               nextKey?: string;
//               prevKey?: string;
//               quitKey?: string;
//           };
//     compareReplay?: boolean;
//
//     // would need a separate function outside the scope of TestRootElement.after to
//     // handle this so that you could examine snapshots without creating a TestRootElement
//     // and for comparative replay
//     // replaySource?: "actual" | "expected";
// };
//
// type TestID = {
//     category: string;
//     name: string;
// };
//
// export class After {
//     private readonly frames: string[];
//     private readonly config: AfterConfig;
//
//     constructor(frames: string[], config: AfterConfig) {
//         this.frames = frames;
//         this.config = config;
//     }
//
//     private static FrameSeparator = "\n" + "[FRAME_SEPARATOR]--".padStart(80, "-") + "\n";
//
//     public async run() {
//         if (process.env.SNAPSHOT_TESTING) {
//             return this.writeFile();
//         }
//
//         await this.handleReplay();
//         await this.port();
//     }
//
//     private handleReplay() {
//         if (!this.config.replay) return;
//         const replayType =
//             typeof this.config.replay === "object"
//                 ? this.config.replay.type
//                 : this.config.replay;
//
//         if (replayType === "none") return;
//         return replayType === "static"
//             ? this.handleStaticReplay()
//             : this.handleInteractiveReplay();
//     }
//
//     private handleStaticReplay() {
//         this.frames.forEach((frame, i) => {
//             this.printFrame(frame, i + 1, { lastFrame: i === this.frames.length - 1 });
//         });
//     }
//
//     private handleInteractiveReplay() {
//         let nextKey = "n";
//         let prevKey = "p";
//         let quitKey = "q";
//
//         if (typeof this.config.replay === "object") {
//             nextKey = this.config.replay.nextKey ?? nextKey;
//             prevKey = this.config.replay.prevKey ?? prevKey;
//             quitKey = this.config.replay.quitKey ?? quitKey;
//         }
//
//         process.stdout.write(
//             `Interactive replay mode\n  [${nextKey}]       next frame\n  [${prevKey}]       previous frame\n  [${quitKey}]       quit\n  [any key] start replay\n`,
//         );
//
//         return new Promise<void>((res) => {
//             let i = -1;
//             const handleData = (buf: Buffer) => {
//                 const key = buf.toString();
//                 if (key === quitKey || buf[0] === 3) {
//                     return exit();
//                 }
//
//                 const prevIdx = i;
//                 const dx = key === nextKey ? +1 : key === prevKey ? -1 : 0;
//                 i = Math.max(0, i + dx);
//                 i = Math.min(i, this.frames.length - 1);
//
//                 // prevent being allowed to reprint the same frame
//                 if (prevIdx === i) return;
//
//                 const frame = this.frames[i];
//                 if (frame) {
//                     this.printFrame(frame, i + 1, { lastFrame: false });
//                 }
//             };
//
//             const exit = () => {
//                 process.stdin.setRawMode(true);
//                 process.stdin.off("data", handleData);
//                 process.stdin.pause();
//                 process.stdout.write("\n");
//                 res();
//             };
//
//             process.stdin.setRawMode(true);
//             process.stdin.on("data", handleData);
//         });
//     }
//
//     private printFrame(frame: string, frameIdx: number, opts = { lastFrame: false }) {
//         const line = "\n" + "─".repeat(process.stdout.columns) + "\n";
//
//         const id = this.createTestID();
//
//         let output = `${line}Frame ${frameIdx} / ${this.frames.length}  │  `;
//         output += `${id.category} ⇛ ${id.name}`;
//         output += `${line}${frame}`;
//
//         if (opts.lastFrame) {
//             output += "\n";
//         }
//
//         process.stdout.write(output);
//     }
//
//     private decodeFileName(fname: string): TestID {
//         fname = path.parse(fname).name;
//         const sp = fname.split(".");
//         const name = sp.pop()!;
//         const category = sp.join(".")!;
//         return { name, category };
//     }
//
//     private createTestID(): TestID {
//         const category = (this.config.category ?? "uncategorized")
//             .trim()
//             .split(" ")
//             .join("-")
//             .toLowerCase()
//             .replaceAll(/\.+/gm, " ")
//             .trim()
//             .split(" ")
//             .join(".");
//
//         const name = (this.config.name ?? Date.now().toString())
//             .split(" ")
//             .join("-")
//             .toLowerCase();
//
//         return { category, name };
//     }
//
//     private getFileName() {
//         const id = this.createTestID();
//         return `${id.category}.${id.name}`;
//     }
//
//     private writeFile() {
//         const extension = process.env.SNAPSHOT_TESTING ? "actual" : "expected";
//         const contents = this.frames.join(After.FrameSeparator);
//         const snapshots = path.join(process.cwd(), "snapshots/frames");
//         const fname = `${this.getFileName()}.${extension}`;
//         const fpath = path.join(snapshots, fname);
//
//         if (!process.env.SNAPSHOT_TESTING) {
//             process.stdout.write(`\nwriting frames:\n  ${fpath}\n`);
//         }
//
//         fs.mkdirSync(snapshots, { recursive: true });
//         fs.rmSync(fpath, { force: true });
//         fs.writeFileSync(fpath, contents, "utf8");
//
//         // opening in an editor and saving could introduce extra hidden characters
//         // which would make strict equality checking fail, so make readonly
//         fs.chmodSync(fpath, 0o444);
//     }
//
//     private async port() {
//         if (!this.config.port) return;
//         this.writeFile();
//         this.copyCase();
//     }
//
//     private copyCase() {
//         const file = path.join(process.cwd(), "dev/snapshots/create-snapshot.ts");
//         const dest = path.join(process.cwd(), "snapshots/cases");
//
//         fs.mkdirSync(dest, { recursive: true });
//         const contents = fs.readFileSync(file, "utf8");
//
//         fs.writeFileSync(
//             path.join(process.cwd(), "snapshots/cases", this.getFileName() + ".ts"),
//             contents,
//             "utf8",
//         );
//     }
// }
