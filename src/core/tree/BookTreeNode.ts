import { TreeNode, type ITreeMaster } from "./TreeNode.js";
import { CoreTreeNode } from "./CoreTreeNode.js";
import type { CoreElement } from "../CoreElement.js";

export interface IBookControl<T> {
    forward(n: number): T | undefined;
    backward(n: number): T | undefined;
    goTo(page: T | number): T | undefined;
    get currentPage(): T | undefined;
}

export class BookTreeNode extends TreeNode implements IBookControl<CoreElement> {
    private _facade: CoreTreeNode;
    private _idx: number;

    constructor(...args: ConstructorParameters<typeof TreeNode>) {
        super(...args);
        this._facade = new CoreTreeNode();
        this._idx = 0;
    }

    get facadeChildren() {
        return this._facade.children as readonly CoreElement[];
    }

    get currentPage(): CoreElement | undefined {
        return this._tree.children[0];
    }

    forward(n: number): CoreElement | undefined {
        return this.displacePage(Math.abs(n));
    }

    backward(n: number): CoreElement | undefined {
        return this.displacePage(-Math.abs(n));
    }

    goTo(page: number | CoreElement): CoreElement | undefined {
        if (typeof page === "number") {
            this._idx = page;
            return this.focusPage(this._facade.children[this._idx]);
        }
        return this.focusPage(page);
    }

    private focusPage(next: CoreElement | undefined): CoreElement | undefined {
        if (!next) return;
        if (!this._facade.has(next)) return;
        if (this.currentPage === next) return;

        if (this.currentPage) super.remove(this.currentPage);
        super.insert(next);
        return next;
    }

    private displacePage(n: number) {
        this._idx += n;
        this.clampIdx();
        const next = this._facade.children[this._idx];
        return this.focusPage(next);
    }

    private clampIdx() {
        this._idx = Math.max(0, this._idx);
        this._idx = Math.min(this._facade.children.length - 1, this._idx);
    }

    private updatePageAfterTreeMutation() {
        this.clampIdx();

        const next = this._facade.children[this._idx];
        this.focusPage(next);
    }

    override insert(child: CoreElement, idx?: number): void {
        this._facade.insert(child, idx);
        this.updatePageAfterTreeMutation();
    }

    override remove(child: CoreElement, idx?: number, freeRecursive?: boolean): void {
        if (freeRecursive || this.currentPage === child) {
            super.remove(child, idx, freeRecursive);
        }
        this._facade.remove(child);
        this.updatePageAfterTreeMutation();
    }

    override replaceChildren(
        children: (CoreElement | undefined | null)[],
        freeRecursive?: boolean,
    ): void {
        for (let i = this.facadeChildren.length - 1; i >= 0; --i) {
            const yogaNode = this.facadeChildren[i].yogaNode;
            this.remove(this.facadeChildren[i], this.facadeChildren.length - 1);
            if (freeRecursive) {
                yogaNode.freeRecursive();
            }
        }

        children.forEach((c) => c && this.insert(c));
    }
}
