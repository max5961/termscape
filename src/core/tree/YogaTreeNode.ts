import type { YogaNode } from "../../Types.js";
import type { ITreeNode } from "./ITreeNode.js";

export class YogaTreeNode implements ITreeNode<YogaTreeNode> {
    private _node: YogaNode;
    public get node() {
        return this._node;
    }

    constructor(node: YogaNode) {
        this._node = node;
    }

    insert(child: YogaTreeNode, idx: number, hasChild: boolean): void {
        if (hasChild) {
            this.remove(child, undefined, false);
        }
        this._node.insertChild(child._node, idx);
    }

    remove(child: YogaTreeNode, _idx: undefined, freeRecursive?: boolean): void {
        this._node.removeChild(child._node);
        if (freeRecursive) {
            child._node.freeRecursive();
        }
    }
}
