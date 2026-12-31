import type { CoreElement } from "../CoreElement.js";
import type { ITreeNode } from "./ITreeNode.js";

export class CoreTreeNode implements ITreeNode<CoreElement> {
    private _members: Set<CoreElement>;
    private _children: CoreElement[];

    constructor() {
        this._members = new Set();
        this._children = [];
    }

    public get children(): readonly CoreElement[] {
        return this._children;
    }

    public has(child: CoreElement) {
        return this._members.has(child);
    }

    insert(child: CoreElement, idx?: number, hasChild?: boolean): number {
        if (hasChild) {
            this.remove(child); // idx correlates to insertion index, not removal index
        }
        this._members.add(child);

        if (idx === undefined) {
            this._children.push(child);
            return this._children.length - 1;
        }

        this._children.splice(idx, 0, child);
        return idx;
    }

    remove(child: CoreElement, idx?: number): number {
        idx ??= this._children.indexOf(child);
        this._members.delete(child);
        this._children.splice(idx, 1);
        return idx;
    }
}
