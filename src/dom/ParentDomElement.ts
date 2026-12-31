import type { IStyle } from "../core/style/IStyle.js";
import { CoreElement } from "../core/CoreElement.js";
import type { IProps } from "../core/props/IProps.js";
import { DomElement } from "./DomElement.js";

interface IDomParent {
    appendChild(child: DomElement): void;
    removeChild(child: DomElement): void;
    insertBefore(child: DomElement, beforeChild: DomElement): void;
    replaceChildren(nextChildren: (DomElement | undefined | null)[]): void;
    get parentElement(): DomElement | undefined;
    get firstElementChild(): DomElement | undefined;
    get lastElementChild(): DomElement | undefined;
    get children(): DomElement[];
}

export abstract class ParentDomElement<
        S extends keyof IStyle = keyof IStyle,
        P extends keyof IProps = keyof IProps,
    >
    extends DomElement<S, P>
    implements IDomParent
{
    /** @internal */
    public abstract override readonly _core: CoreElement;

    public appendChild(child: DomElement): void {
        this._core.treeNode.insert(child._core);
    }

    public removeChild(child: DomElement): void {
        this._core.treeNode.remove(child._core);
    }

    public insertBefore(child: DomElement, beforeChild: DomElement): void {
        const idx = this._core.treeNode.children.indexOf(beforeChild._core);
        if (idx !== -1) {
            this._core.treeNode.insert(child._core, idx);
        }
    }

    public replaceChildren(nextChildren: (DomElement | undefined | null)[]): void {
        this._core.treeNode.replaceChildren(nextChildren.map((c) => c?._core));
    }

    get parentElement() {
        return this._core.treeNode.parentElement?.shell;
    }
    get firstElementChild() {
        return this._core.treeNode.children[0]?.shell;
    }
    get lastElementChild() {
        return this._core.treeNode.children[this._core.treeNode.children.length - 1]
            ?.shell;
    }
    get children() {
        return this._core.treeNode.children.map((c) => c.shell);
    }
}
