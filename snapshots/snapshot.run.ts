import { Snapshot } from "../src/testing/index.js";

Snapshot.run({
    path: {
        build: {
            root: "snapshots/.build/snapshots",
            creator: "snapshots/.build/snapshots/create/snapshot.create.js",
        },
        source: {
            root: "snapshots",
            creator: "snapshots/create/snapshot.create.ts",
        },
    },
    replayAfter: {
        type: "interactive",
        nextKey: "j",
        prevKey: "k",
        quitKey: "p",
        interactiveClearBetweenFrames: true,
    },
});
