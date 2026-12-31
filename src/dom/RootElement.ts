import { CoreRootElement } from "../core/CoreRootElement.js";
import { Specs } from "./specs/Specs.js";
import type { TaskOp } from "../core/TaskQueue.js";
import type { IRuntime, RuntimeSetup } from "../Types.js";
import type { CoreTestRootElement } from "../testing/TestRoot.js";
import { ParentDomElement } from "./ParentDomElement.js";

interface IRootElement {
    readonly runtime: IRuntime;
}

export abstract class AbstractRootElement
    extends ParentDomElement<Specs.Root.Style, Specs.Root.Props>
    implements IRootElement
{
    /** @internal */
    public abstract override readonly _core: CoreRootElement | CoreTestRootElement;
    protected abstract readonly _runtimeController: IRuntime;

    public get runtime() {
        return this._runtimeController;
    }

    public start() {
        return this._core.runtime.startRuntime();
    }

    public exit() {
        return this._core.runtime.endRuntime();
    }

    public get exited() {
        return this._core.runtime.createExitPromise();
    }

    public createTask(task: TaskOp[]) {
        return this._core.scheduler.createTask(task);
    }

    public cancelTask(taskId: number) {
        return this._core.scheduler.cancelTask(taskId);
    }
}

export class RootElement extends AbstractRootElement {
    /** @internal */
    public override readonly _core: CoreRootElement;
    protected override readonly _runtimeController: IRuntime;

    constructor(setup: RuntimeSetup) {
        super();
        this._core = new CoreRootElement(this, Specs.Root, setup);
        this._runtimeController = this._core.runtime.createController();
    }
}
