import type { IProps } from "../core/props/IProps.js";
import type { RuntimeSetup } from "../Types.js";
import type { DomElement } from "./DomElement.js";
import type { Specs } from "./specs/Specs.js";
import type { Configure, ConfigureLeaf } from "./types.js";
import { BookElement } from "./BookElement.js";
import { BoxElement } from "./BoxElement.js";
import { LineElement } from "./LineElement.js";
import { RootElement } from "./RootElement.js";

export const create = {
    root: (setup: RuntimeSetup = {}) => {
        return new RootElement(setup);
    },

    box: (config?: Configure<Specs.Box.Style, Specs.Box.Props, BoxElement>) => {
        const elem = new BoxElement();
        configure(elem, config);
        return elem;
    },

    line: (config?: ConfigureLeaf<Specs.Line.Style, Specs.Line.Props, LineElement>) => {
        const elem = new LineElement();
        configure(elem, config);
        return elem;
    },

    book: (config?: Configure<Specs.Box.Style, Specs.Box.Props, BookElement>) => {
        const elem = new BookElement();
        configure(elem, config);
        return elem;
    },
};

function configure(elem: DomElement, config: any) {
    if (!config) return;

    if (config.style) {
        elem.style = config.style;
    }

    if (config.props) {
        for (const key in config.props) {
            elem.setProp(key as keyof IProps, config.props[key as keyof IProps]);
        }
    }

    if (config.parent) {
        config.parent.appendChild(elem);
    }

    if (config.children) {
        const children = (
            Array.isArray(config.children) ? config.children : config.children()
        ) as DomElement[];
        children.forEach((child) => elem.appendChild(child));
    }

    config.setup?.(elem);
}
