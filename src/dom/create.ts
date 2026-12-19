import type { RuntimeSetup } from "../core/runtime/Runtime.js";
import { TestRootElement } from "../test-utils/TestRootElement.js";
import type { TestRuntimeSetup } from "../Types.js";
import { BoxElement } from "./BoxElement.js";
import { RootElement } from "./RootElement.js";

class Create {
    root = (setup: RuntimeSetup) => {
        return new RootElement(setup);
    };

    /** @internal for snapshot testing */
    testRoot = (setup: TestRuntimeSetup) => {
        return new TestRootElement(setup);
    };

    // box = (config?: ConfigureElement<Specs.Box.Style, Specs.Box.Props>) => {
    box = () => {
        return new BoxElement();
    };
}

export const create = new Create();
