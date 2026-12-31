import { CoreBookElement } from "../core/CoreBookElement.js";
import type { IProps } from "../core/props/IProps.js";
import type { IStyle } from "../core/style/IStyle.js";
import type { IBookControl } from "../core/tree/BookTreeNode.js";
import type { DomElement } from "./DomElement.js";
import { ParentDomElement } from "./ParentDomElement.js";
import { Specs } from "./specs/Specs.js";

export class BookElement
    extends ParentDomElement<Specs.Box.Style, Specs.Box.Props>
    implements IBookControl<DomElement>
{
    /** @internal */
    public override readonly _core: CoreBookElement;

    constructor() {
        super();
        this._core = new CoreBookElement(this, Specs.Box);
    }

    get currentPage(): DomElement<keyof IStyle, keyof IProps> | undefined {
        return this._core.treeNode.currentPage?.shell;
    }

    forward(n: number = 1): DomElement<keyof IStyle, keyof IProps> | undefined {
        return this._core.treeNode.forward(n)?.shell;
    }

    backward(n: number = 1): DomElement<keyof IStyle, keyof IProps> | undefined {
        return this._core.treeNode.backward(n)?.shell;
    }

    goTo(
        page: number | DomElement<keyof IStyle, keyof IProps>,
    ): DomElement<keyof IStyle, keyof IProps> | undefined {
        return this._core.treeNode.goTo(typeof page === "number" ? page : page._core)
            ?.shell;
    }
}
