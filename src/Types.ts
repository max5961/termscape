import type { Ansi } from "./core/Ansi.js";
import type { Canvas } from "./core/canvas/Canvas.js";
import type { Grid } from "./core/canvas/types.js";
import type { CoreElement } from "./core/CoreElement.js";
import type { DomElement } from "./dom/DomElement.js";
import type { AfterConfig } from "./test-utils/After.js";

export type { Node as YogaNode, Edge } from "yoga-wasm-web/auto";
export type Point = { x: number; y: number };
export type WriteMode = "refresh" | "row" | "cell";

export interface ProcessLike {
    stdout: StdoutLike;
    stdin: StdinLike;
    env?: Record<string, string | undefined>;
    nextTick(cb: () => unknown, ...args: any[]): void;
    on(e: "exit" | "beforeExit" | "SIGINT", cb: () => unknown): void;
    off(e: "exit" | "beforeExit" | "SIGINT", cb: () => unknown): void;
    exit(code?: number | string | null | undefined): never;
}
export interface StdoutLike {
    on(e: "resize", cb: () => unknown): void;
    off(e: "resize", cb: () => unknown): void;
    write(d: string | Buffer): void;
    setMaxListeners(n: number): StdoutLike;
    rows: number;
    columns: number;
}
export interface StdinLike {
    on(e: "data", cb: (buf: Buffer) => unknown): void;
    off(e: "data", cb: (buf: Buffer) => unknown): void;
    pause(): void;
    resume(): void;
    setRawMode(v: boolean): void;
    isTTY: boolean;
}

type _ExtendsProcessLike<T extends ProcessLike> = T;
type _ExtendsStdoutLike<T extends StdoutLike> = T;
type _ExtendsStdinLike<T extends StdinLike> = T;
type _ProcessLikeTypeCheck = _ExtendsProcessLike<typeof process>;
type _StdoutLikeTypeCheck = _ExtendsStdoutLike<typeof process.stdout>;
type _StdinLikeTypeCheck = _ExtendsStdinLike<typeof process.stdin>;
const _processLikeTypeCheck = (_process: ProcessLike) => {};
_processLikeTypeCheck(process);
const _stdoutLikeTypeCheck = (_stdout: StdoutLike) => {};
_stdoutLikeTypeCheck(process.stdout);
const _stdinLikeTypeCheck = (_stdin: StdinLike) => {};
_stdinLikeTypeCheck(process.stdin);

export type CoreRootEvents = {
    "post-layout": [Readonly<Grid>];
    "end-runtime": [];
};

export type CreateCore<T extends CoreElement> = (shell: DomElement) => T;

export type ColorHint = "#" | "rgb()";
export type AnsiColor = keyof typeof Ansi.color;
export type Color = ColorHint | AnsiColor | (string & {});

export type Title = {
    textContent: string;
    color?: Color;
};

export type DrawFn = (
    core: CoreElement,
    canvas: Canvas,
    isLowestLayer?: boolean,
) => unknown;

export type ThisifyFirstParam<T> = T extends (first: infer F, ...args: infer A) => infer R
    ? (this: F, ...args: A) => R
    : never;

export interface IRuntime {
    readonly process: ProcessLike;
    readonly stdout: StdoutLike;
    readonly stdin: StdinLike;
    altScreen: boolean;
    mouse: boolean;
    mouseMode: 0 | 3;
    kittyKeyboard: boolean;
    debounceMs: number;
    writeMode: WriteMode;
    exitOnCtrlC: boolean;
    exitForcesEndProc: boolean;
    ambiWidth: 1 | 2;
}

export type RuntimeSetup = Partial<IRuntime & { startOnCreate: boolean }>;
export type TestRuntimeSetup = RuntimeSetup & {
    initStdoutDim?: { rows: number; columns: number };
    after?: AfterConfig;
};
