import type { Renderer } from "./renderer/Renderer.js";
import type { StateChange } from "./renderer/RenderStateChange.js";

export type RenderFn = Renderer["render"];

export class RenderBatch {
    private bitmask: number;
    private renderFn: RenderFn;

    constructor(renderFn: RenderFn) {
        this.renderFn = renderFn;
        this.bitmask = 0;
    }

    public requestRender(change: StateChange) {
        this.bitmask |= change;
    }

    public performRender() {
        const change = this.bitmask;
        this.bitmask = 0;
        this.renderFn(change);
    }

    public get needsRender() {
        return !!this.bitmask;
    }
}
