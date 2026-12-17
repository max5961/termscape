import { CoreRootElement } from "../core/CoreRootElement.js";
import type { RuntimeSetup } from "../core/runtime/Runtime.js";
import { CoreTestRootElement } from "../test-utils/CoreTestRoot.js";
import { TestRootElement } from "../test-utils/TestRootElement.js";
import { BoxElement } from "./BoxElement.js";
import { RootElement } from "./RootElement.js";

class Create {
    root = (setup?: RuntimeSetup) => {
        return new RootElement((shell) => {
            return new CoreRootElement(shell, setup ?? {});
        });
    };

    /** @internal for snapshot testing */
    testRoot = (setup?: RuntimeSetup) => {
        return new TestRootElement((shell) => {
            return new CoreTestRootElement(shell, setup ?? {}, { rows: 20, columns: 40 });
        });
    };

    box = () => {
        return new BoxElement();
    };
}

// typescript doesn't allow stripInternal on object literals, so the singleton
// route was necessary here
export const create = new Create();
