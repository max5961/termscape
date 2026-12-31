import type { CoreElement } from "../CoreElement.js";
import { StateChange } from "../renderer/RenderStateChange.js";
import type { ITreeNode } from "./ITreeNode.js";

export class PortalTreeNode implements ITreeNode<PortalTreeNode> {
    private _isAttached?: boolean;
    private _core: CoreElement;

    constructor(core: CoreElement) {
        this._core = core;
    }

    insert(child: PortalTreeNode, _idx?: number): void {
        if (child._isAttached) return;
        child._isAttached = true;
        this.handleChildRootAttach(child._core);
    }

    remove(child: PortalTreeNode, _idx?: number, _freeRecursive?: boolean): void {
        child._isAttached = false;
        this.handleChildRootDetach(child._core);
    }

    replaceChildren(
        children: (PortalTreeNode | null | undefined)[],
        _freeRecursive?: boolean,
    ): void {
        children.forEach((c) => c && this.remove(c));
    }

    private dfs(core: CoreElement, cb: (core: CoreElement) => void) {
        cb(core);

        core.treeNode.children.forEach((child) => {
            this.dfs(child, cb);
        });
    }

    private handleChildRootAttach(child: CoreElement) {
        const root = this._core.root.getAttachedRoot();
        if (root) {
            root.scheduleRender(StateChange.Layout);
            this.dfs(child, (child) => {
                child.root.onAttach(root);
            });
        }
    }

    private handleChildRootDetach(child: CoreElement) {
        const root = this._core.root.getAttachedRoot();
        if (root) {
            root.scheduleRender(StateChange.Layout);
            this.dfs(child, (child) => {
                child.root.onDetach(root);
            });
        }
    }
}
