import { CoreRootElement } from "../core/CoreRootElement.js";
import { DomElement } from "./DomElement.js";
import type { IRuntime, RuntimeSetup } from "../core/runtime/Runtime.js";
import { Specs } from "./specs/Specs.js";

interface IRootElement {
    readonly runtime: IRuntime;
}

export class RootElement
    extends DomElement<Specs.Root.Style, Specs.Root.Props>
    implements IRootElement
{
    protected override readonly _core: CoreRootElement;
    private readonly _runtimeController: IRuntime;

    constructor(setup: RuntimeSetup) {
        super();
        this._core = new CoreRootElement(this, Specs.Root, setup);
        this._runtimeController = this._core.runtime.createController();
    }

    public get runtime() {
        return this._runtimeController;
    }

    public start() {
        return this._core.runtime.startRuntime();
    }

    public exit() {
        return this._core.runtime.endRuntime();
    }
}
