import type { CoreElement } from "../CoreElement.js";

export class DrawOrder {
    private readonly _layers: Map<number, CoreElement[]>;
    private _ops: (() => unknown)[] | undefined;

    constructor() {
        this._layers = new Map();
        this._ops = undefined;
    }

    public reset() {
        this._layers.clear();
        this._ops = undefined;
    }

    public add(zIndex: number, core: CoreElement) {
        if (!this._layers.get(zIndex)) {
            this._layers.set(zIndex, []);
        }
        this._layers.get(zIndex)!.push(core);
    }

    public get ops() {
        return (this._ops ??= [...this._layers.keys()]
            .sort((a, b) => a - b)
            .flatMap((layer, idx) => {
                const isLowestLayer = idx === 0;
                return this._layers
                    .get(layer)!
                    .map((core) => () => core.draw(core.canvas!, isLowestLayer));
            }));
    }
}
