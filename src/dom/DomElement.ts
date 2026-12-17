import type { IStyle } from "../core/style/IStyle.js";
import type { ITreeNode } from "../core/TreeNode.js";
import type { Props, Style } from "./types.js";
import { CoreElement } from "../core/CoreElement.js";
import type { Action } from "term-keymap";
import type { IProps } from "../core/props/IProps.js";

export abstract class DomElement<
    S extends keyof IStyle = keyof IStyle,
    P extends keyof IProps = keyof IProps,
> implements ITreeNode<DomElement>
{
    protected abstract readonly _core: CoreElement;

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

    public appendChild(child: DomElement): void {
        return this._core.treeNode.appendChild(child._core);
    }

    public removeChild(child: DomElement): void {
        return this._core.treeNode.removeChild(child._core);
    }

    public insertBefore(child: DomElement, beforeChild: DomElement): void {
        return this._core.treeNode.insertBefore(child._core, beforeChild._core);
    }

    public replaceChildren(
        children: (DomElement | null | undefined)[],
        freeRecursive?: boolean,
    ): void {
        return this._core.treeNode.replaceChildren(
            children.map((c) => c?._core),
            freeRecursive,
        );
    }

    public get parentElement(): DomElement | undefined {
        return this._core.treeNode.parentElement?.shell;
    }

    public get firstElementChild(): DomElement | undefined {
        return this._core.treeNode.firstElementChild?.shell;
    }

    public get lastElementChild(): DomElement | undefined {
        return this._core.treeNode.lastElementChild?.shell;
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
}
