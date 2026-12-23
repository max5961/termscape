import type { StdoutLike } from "../Types.js";
import type { TestSetup } from "./types.js";

export class MockStdout implements StdoutLike {
    private _rows: number;
    public get rows() {
        return this._rows;
    }
    public set rows(_n: number) {
        // noop
    }
    private _columns: number;
    public get columns() {
        return this._columns;
    }
    public set columns(_n: number) {
        // noop
    }
    private resizeListeners = new Set<() => unknown>();

    constructor(initStdoutDim: TestSetup["initStdoutDim"]) {
        this._rows = initStdoutDim?.rows ?? 24;
        this._columns = initStdoutDim?.columns ?? 80;
    }

    public emitResizeEvent(
        type: "set" | "offset",
        { rows, columns }: { rows: number; columns: number },
    ) {
        if (type === "set") {
            this._rows = rows;
            this._columns = columns;
        } else {
            this._rows += rows;
            this._columns += columns;
        }

        this._rows = Math.max(0, this._rows);
        this._columns = Math.max(0, this._columns);

        this.resizeListeners.forEach((handler) => {
            handler();
        });
    }

    on(_e: "resize", cb: () => unknown): void {
        this.resizeListeners.add(cb);
    }

    off(_e: "resize", cb: () => unknown): void {
        this.resizeListeners.delete(cb);
    }

    // noop
    write(_d: string | Buffer): void {}

    // noop
    setMaxListeners(_n: number): StdoutLike {
        return this;
    }
}
