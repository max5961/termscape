import type { DomElement } from "../dom/DomElement.js";
import type { ShellSpec } from "../dom/types.js";
import { CoreElement } from "./CoreElement.js";
import { BookTreeNode } from "./tree/BookTreeNode.js";

export class CoreBookElement extends CoreElement {
    public override readonly treeNode: BookTreeNode;

    constructor(shell: DomElement, spec: ShellSpec) {
        super(shell, spec);
        this.treeNode = new BookTreeNode(this);
    }
}
