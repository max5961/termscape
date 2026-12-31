import { CoreBookElement } from "../core/CoreBookElement.js";
import type { IProps } from "../core/props/IProps.js";
import type { IStyle } from "../core/style/IStyle.js";
import type { IBookControl } from "../core/tree/BookTreeNode.js";
import { DomElement } from "./DomElement.js";
import { Specs } from "./specs/Specs.js";

export class BookElement
    extends DomElement<Specs.Box.Style, Specs.Box.Props>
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

    // These getters must be overridden so that the Dom reflects the facade of
    // children, rather than the actual child attached to the tree (page).  This
    // is better than forcing each TreeNode class to return a "realChildren" variable
    // and remembering to use that during rendering.

    override get firstElementChild(): DomElement<keyof IStyle, keyof IProps> {
        return this._core.treeNode.facadeChildren[0]?.shell;
    }
    override get lastElementChild(): DomElement<keyof IStyle, keyof IProps> {
        return this._core.treeNode.facadeChildren[
            this._core.treeNode.facadeChildren.length - 1
        ]?.shell;
    }
    override get children(): DomElement<keyof IStyle, keyof IProps>[] {
        return this._core.treeNode.facadeChildren.map((c) => c.shell);
    }
}
