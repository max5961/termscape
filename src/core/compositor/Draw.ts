import type { Canvas } from "../canvas/Canvas.js";
import type { CoreElement } from "../CoreElement.js";

export class Draw {
    private layers: Map<number, (() => unknown)[]>;
    private ops: (() => unknown)[] | undefined;
    private lowestLayer: number;

    constructor() {
        this.layers = new Map();
        this.lowestLayer = 0;
    }

    public reset() {
        this.layers = new Map();
        this.ops = undefined;
    }

    private getDrawOps() {
        if (this.ops) return this.ops;

        this.ops = [...this.layers.keys()]
            .sort((a, b) => a - b)
            .flatMap((layer) => {
                return this.layers.get(layer)!;
            });

        return this.ops;
    }

    public performDrawOps() {
        const ops = this.getDrawOps();
        ops.forEach((op) => op());
    }

    public getLowestLayer() {
        return this.lowestLayer;
    }

    public enqueue(zIndex: number, core: CoreElement, canvas: Canvas) {
        this.lowestLayer = Math.min(this.lowestLayer, zIndex);

        if (!this.layers.get(zIndex)) {
            return this.layers.set(zIndex, [() => core.draw(canvas)]);
        }
        this.layers.get(zIndex)!.push(() => core.draw(canvas));
    }
}
