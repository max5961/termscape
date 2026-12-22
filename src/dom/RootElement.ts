import { CoreRootElement } from "../core/CoreRootElement.js";
import { DomElement } from "./DomElement.js";
import { Specs } from "./specs/Specs.js";
import type { TaskOp } from "../core/TaskQueue.js";
import type { IRuntime, RuntimeSetup } from "../Types.js";
import type { CoreTestRootElement } from "../test-utils/CoreTestRoot.js";

interface IRootElement {
    readonly runtime: IRuntime;
}

export class RootElement
    extends DomElement<Specs.Root.Style, Specs.Root.Props>
    implements IRootElement
{
    protected override readonly _core: CoreRootElement;
    private readonly _runtimeController: IRuntime;

    constructor(
        setup: RuntimeSetup,
        Core: typeof CoreRootElement | typeof CoreTestRootElement = CoreRootElement,
    ) {
        super();
        this._core = new Core(this, Specs.Root, setup);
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
