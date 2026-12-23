import type { RuntimeSetup } from "../Types.js";
import type { _RecursiveRequired } from "../util.js";
import type { Snapshot } from "./Snapshot.js";

export type SnapshotConfigSetup = {
    path: {
        build: {
            root: string;
            creator: string;
            cases?: string;
            frames?: string;
        };
        source: {
            root: string;
            creator: string;
            cases?: string;
            frames?: string;
            archive?: string;
        };
    };
    sourceType?: ".js" | ".ts";
    replayAfter?: {
        type: "static" | "interactive" | "none";
        nextKey?: string;
        prevKey?: string;
        quitKey?: string;
        interactiveClearBetweenFrames?: boolean;
    };
};

// prettier-ignore
export type SnapshotConfig = 
    _RecursiveRequired<SnapshotConfigSetup>
    & { 
        command: "create-case" | "test-cases" | "refresh-cases" | "sync" | "none";
    };

export type CaseDesc = {
    category: string;
    test: string;
};

export type TestSetup = RuntimeSetup &
    CaseDesc & {
        initStdoutDim?: { rows: number; columns: number };
    };

export type SnapshotExtension = ["actual"] | ["expected"] | ["actual", "expected"];
export type RunSnapshot = ReturnType<(typeof Snapshot)["create"]>;
