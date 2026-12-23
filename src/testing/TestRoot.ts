import type { CoreRootEvents, IRuntime } from "../Types.js";
import type { SnapshotConfig, TestSetup } from "./types.js";
import type { DomElement } from "../dom/DomElement.js";
import { CoreRootElement } from "../core/CoreRootElement.js";
import { MockStdin } from "./MockStdin.js";
import { MockStdout } from "./MockStdout.js";
import { AbstractRootElement } from "../dom/RootElement.js";
import { GridConverter } from "../core/renderer/GridConverter.js";
import { After } from "./After.js";
import { Specs } from "../dom/specs/Specs.js";

export class CoreTestRootElement extends CoreRootElement {
    constructor(shell: DomElement, setup: TestSetup) {
        super(shell, Specs.Root, {
            ...setup,
            stdin: new MockStdin(),
            stdout: new MockStdout(setup.initStdoutDim),
        });
    }
}

export class TestRootElement extends AbstractRootElement {
    protected override readonly _core: CoreTestRootElement;
    protected override _runtimeController: IRuntime;
    private readonly _frames: string[];
    private readonly _after: After;

    constructor(setup: TestSetup, config: SnapshotConfig, sourcepath: string) {
        super();
        this._core = new CoreTestRootElement(this, setup);
        this._runtimeController = this._core.runtime.createController();

        this._frames = [];
        this._after = new After(this._frames, setup, config, sourcepath);
        this._core.on("post-layout", this.handlePostLayout);
        this._core.on("end-runtime", () => this._after.run());
    }

    public get queue() {
        return {
            run: (cb: () => unknown) => {
                this.createTask([cb]);
                return this.queue;
            },
            stdin: (...args: Parameters<MockStdin["sendStdinData"]>) => {
                const stdin = this.runtime.stdin as MockStdin;
                this.createTask([() => stdin.sendStdinData(...args)]);
                return this.queue;
            },
            resize: (...args: Parameters<MockStdout["emitResizeEvent"]>) => {
                const stdout = this.runtime.stdout as MockStdout;
                this.createTask([() => stdout.emitResizeEvent(...args)]);
                return this.queue;
            },
            end: () => {
                this.createTask([() => this.exit()]);
                return this.queue;
            },
        };
    }

    private handlePostLayout = (...[grid]: CoreRootEvents["post-layout"]) => {
        const frame = GridConverter.stringifyGrid(grid).output;
        if (frame === this._frames[this._frames.length - 1]) {
            return;
        }

        this._frames.push(frame);
    };
}
