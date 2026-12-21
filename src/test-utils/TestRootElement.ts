import { RootElement } from "../dom/RootElement.js";
import { CoreTestRootElement } from "./CoreTestRoot.js";
import type { CoreRootEvents, TestRuntimeSetup } from "../Types.js";
import { GridConverter } from "../core/renderer/GridConverter.js";
import { Record } from "./Record.js";
import { After, type AfterConfig } from "./After.js";

export class TestRootElement extends RootElement {
    protected declare _core: CoreTestRootElement;
    private readonly _frames: string[];
    private readonly _record: Record;
    private _after: After | undefined;

    constructor(setup: TestRuntimeSetup) {
        super(setup, CoreTestRootElement);
        this._frames = [];
        this._record = new Record(this);
        this._core.on("post-layout", this.handlePostLayout);
        this._core.on("end-runtime", () => this._after?.run());

        if (setup.after) {
            this.after(setup.after);
        }
    }

    public get record() {
        return this._record;
    }

    public after(config: AfterConfig) {
        this._after = new After(this._frames, config);
    }

    private handlePostLayout = (...[grid]: CoreRootEvents["post-layout"]) => {
        const frame = GridConverter.stringifyGrid(grid).output;
        if (frame === this._frames[this._frames.length - 1]) {
            return;
        }

        this._frames.push(frame);
    };
}
