import type { IStyle } from "../core/style/IStyle.js";
import type { Props, Style } from "./types.js";
import { CoreElement } from "../core/CoreElement.js";
import type { Action } from "term-keymap";
import type { IProps } from "../core/props/IProps.js";

export interface IDomTreeOperations {
    appendChild(child: DomElement): void;
    removeChild(child: DomElement): void;
    insertBefore(child: DomElement, beforeChild: DomElement): void;
    replaceChildren(
        nextChildren: (DomElement | undefined | null)[],
        freeRecursive?: boolean,
    ): void;
    get parentElement(): DomElement | undefined;
    get firstElementChild(): DomElement | undefined;
    get lastElementChild(): DomElement | undefined;
    get children(): DomElement[];
}

export abstract class DomElement<
    S extends keyof IStyle = keyof IStyle,
    P extends keyof IProps = keyof IProps,
> implements IDomTreeOperations
{
    /** @internal */
    public abstract readonly _core: CoreElement;

    public get style(): Style<S> {
        return this._core.virtual;
    }

    public set style(style: Style<S>) {
        this._core.virtual.__setStyle(style);
    }

    public getProp<T extends P>(prop: T): Props<P>[T] {
        return this._core.props.getProp(prop);
    }

    public setProp<T extends P>(prop: T, value: Props<P>[T]): void {
        return this._core.props.setProp(prop, value);
    }

    public addKeyListener(
        keymap: Action["keymap"],
        callback: (element: typeof this) => unknown,
    ) {
        const wrapper = () => {
            callback(this);
        };

        this._core.root.addAction({
            keymap,
            callback: wrapper,
        });
    }

    appendChild(child: DomElement): void {
        this._core.treeNode.insert(child._core);
    }

    removeChild(child: DomElement): void {
        this._core.treeNode.remove(child._core);
    }

    insertBefore(child: DomElement, beforeChild: DomElement): void {
        const idx = this._core.treeNode.children.indexOf(beforeChild._core);
        if (idx !== -1) {
            this._core.treeNode.insert(child._core, idx);
        }
    }

    replaceChildren(
        nextChildren: (DomElement | undefined | null)[],
        freeRecursive?: boolean,
    ): void {
        this._core.treeNode.replaceChildren(
            nextChildren.map((c) => c?._core),
            freeRecursive,
        );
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
