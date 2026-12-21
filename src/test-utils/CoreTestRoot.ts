import { CoreRootElement } from "../core/CoreRootElement.js";
import type { DomElement } from "../dom/DomElement.js";
import { Specs } from "../dom/specs/Specs.js";
import type { TestRuntimeSetup } from "../Types.js";
import { MockStdin } from "./MockStdin.js";
import { MockStdout } from "./MockStdout.js";

export class CoreTestRootElement extends CoreRootElement {
    constructor(shell: DomElement, setup: TestRuntimeSetup) {
        super(shell, Specs.Root, {
            ...setup,
            stdin: new MockStdin(),
            stdout: new MockStdout(setup.initStdoutDim),
        });
    }
}
