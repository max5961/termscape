import type { CoreElement } from "../CoreElement.js";
import type { ITreeNode } from "./ITreeNode.js";
import { CoreTreeNode } from "./CoreTreeNode.js";
import { PortalTreeNode } from "./PortalTreeNode.js";
import { YogaTreeNode } from "./YogaTreeNode.js";

export interface ITreeMaster<T> extends ITreeNode<T> {
    get parentElement(): T | undefined;
    get firstElementChild(): T | undefined;
    get lastElementChild(): T | undefined;
    get children(): Readonly<T[]>;
}

export class TreeNode implements ITreeNode<CoreElement>, ITreeMaster<CoreElement> {
    protected readonly _core: CoreElement;
    protected readonly _tree: CoreTreeNode;
    protected readonly _yoga: YogaTreeNode;
    protected readonly _portal: PortalTreeNode;
    protected _parentElement?: CoreElement;

    constructor(core: CoreElement) {
        this._core = core;
        this._tree = new CoreTreeNode();
        this._yoga = new YogaTreeNode(core.yogaNode);
        this._portal = new PortalTreeNode(core);
    }

    insert(child: CoreElement, idx?: number): void {
        const hasChild = this._tree.has(child);
        const indexOf = this._tree.insert(child, idx, hasChild);

        this._yoga.insert(child.treeNode._yoga, indexOf, hasChild);
        this._portal.insert(child.treeNode._portal);
        child.treeNode._parentElement = this._core;
    }

    remove(child: CoreElement, idx?: number, freeRecursive?: boolean): void {
        if (!this._tree.has(child)) {
            // throw error
        }

        this._tree.remove(child, idx);
        this._yoga.remove(child.treeNode._yoga, undefined, freeRecursive);
        this._portal.remove(child.treeNode._portal);
        child.treeNode._parentElement = undefined;
    }

    replaceChildren(
        children: (CoreElement | undefined | null)[],
        freeRecursive?: boolean,
    ) {
        for (let i = this.children.length - 1; i >= 0; --i) {
            this.remove(this.children[i], this.children.length - 1, freeRecursive);
        }

        children.forEach((c) => c && this.insert(c));
    }

    get parentElement(): CoreElement | undefined {
        return this._parentElement;
    }

    get children(): readonly CoreElement[] {
        return this._tree.children;
    }

    get firstElementChild(): CoreElement | undefined {
        return this._tree.children[0];
    }

    get lastElementChild(): CoreElement | undefined {
        return this._tree.children[this._tree.children.length - 1];
    }
}
