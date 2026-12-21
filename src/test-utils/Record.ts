import type { MockStdin } from "./MockStdin.js";
import type { MockStdout } from "./MockStdout.js";
import type { TestRootElement } from "./TestRootElement.js";

export class Record {
    private readonly root: TestRootElement;

    constructor(root: TestRootElement) {
        this.root = root;
    }

    private get mockStdout() {
        return this.root.runtime.stdout as MockStdout;
    }
    private get mockStdin() {
        return this.root.runtime.stdin as MockStdin;
    }

    public run = (cb: () => unknown) => {
        this.root.createTask([cb]);
        return this;
    };

    public stdin = (...args: Parameters<MockStdin["sendStdinData"]>) => {
        this.root.createTask([() => this.mockStdin.sendStdinData(...args)]);
        return this;
    };

    public resize = (...args: Parameters<MockStdout["emitResizeEvent"]>) => {
        this.root.createTask([() => this.mockStdout.emitResizeEvent(...args)]);
        return this;
    };

    public end = () => {
        this.root.createTask([() => this.root.exit()]);
    };
}
