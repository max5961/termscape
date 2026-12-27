import { Snapshot } from "../src/testing/index.js";
import type { CaseNames } from "./case-names.js";

Snapshot.run({
    path: {
        src: {
            root: "snapshots",
            creator: "snapshots/create/snapshot.create.ts",
        },
        build: {
            root: "snapshots/.build/snapshots",
            creator: "snapshots/.build/snapshots/create/snapshot.create.js",
        },
    },
    extension: ".ts",
    replay: {
        type: "static",
        nextKey: "j",
        prevKey: "k",
        quitKey: "p",
        interactiveClearBetweenFrames: true,
    },
}).then(async (runner) => {
    runner.generateCaseNameDeclarationFile();

    if (!runner.command) {
        await runner.inspect<CaseNames>(
            "flex-style.flex-direction.column-reverse",
            ".actual",
        );
    }
});
