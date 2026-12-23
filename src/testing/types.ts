import type { RuntimeSetup } from "../Types.js";
import type { _RecursiveRequired } from "../util.js";
import type { Snapshot } from "./Snapshot.js";

export type CaseMetaData = {
    category: string;
    name: string;
};

export type SnapshotSetup = {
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
    _RecursiveRequired<SnapshotSetup>
    & { 
        command?: "create-case" | "test-cases" | "refresh-cases";
    };

export type TestSetup = RuntimeSetup &
    CaseMetaData & {
        initStdoutDim?: { rows: number; columns: number };
    };

export type SnapshotExtension = ["actual"] | ["expected"] | ["actual", "expected"];
export type RunSnapshot = ReturnType<(typeof Snapshot)["create"]>;
