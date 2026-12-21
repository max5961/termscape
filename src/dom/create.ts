import type { IProps } from "../core/props/IProps.js";
import { TestRootElement } from "../test-utils/TestRootElement.js";
import type { RuntimeSetup, TestRuntimeSetup } from "../Types.js";
import { BoxElement } from "./BoxElement.js";
import type { DomElement } from "./DomElement.js";
import { RootElement } from "./RootElement.js";
import type { Specs } from "./specs/Specs.js";
import type { ConfigureElement } from "./types.js";

export class Create {
    root = (setup: RuntimeSetup = {}) => {
        return new RootElement(setup);
    };

    /** @internal for snapshot testing */
    testRoot = (setup: TestRuntimeSetup = {}) => {
        return new TestRootElement(setup);
    };

    box = (config?: ConfigureElement<Specs.Box.Style, Specs.Box.Props, BoxElement>) => {
        const elem = new BoxElement();
        applyConfig(elem, config as ConfigureElement);
        return elem;
    };
}

export const create = new Create();

function applyConfig(elem: DomElement, config?: ConfigureElement) {
    if (!config) return;

    if (config.style) {
        elem.style = config.style;
    }

    if (config.props) {
        for (const key in config.props) {
            elem.setProp(key as keyof IProps, config.props[key as keyof IProps]);
        }
    }

    if (config.children) {
        const children = Array.isArray(config.children)
            ? config.children
            : config.children();
        children.forEach((child) => elem.appendChild(child));
    }

    if (config.parent) {
        config.parent.appendChild(elem);
    }

    config.setup?.(elem);
}
