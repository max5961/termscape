import type { DomElement } from "./DomElement.js";

export class PageManager {
    private children: DomElement[];
    private idx: number;
    private curr: DomElement | undefined;

    constructor() {
        this.children = [];
        this.idx = 0;
    }

    public update(children: DomElement[]): DomElement | undefined {
        this.children = children;
        this.idx = Math.min(this.idx, children.length - 1);
        this.curr = this.children[this.idx];
        return this.curr;
    }

    private clampIdx(idx: number) {
        return Math.min(this.children.length - 1, Math.max(0, idx));
    }

    public forward(n = 1): DomElement | undefined {
        this.idx = this.clampIdx(this.idx + n);
        this.curr = this.children[this.idx];
        return this.curr;
    }

    public backward(n = 1): DomElement | undefined {
        this.idx = this.clampIdx(this.idx - n);
        this.curr = this.children[this.idx];
        return this.curr;
    }

    public focusPage(page: DomElement) {
        const idx = this.children.indexOf(page);
        if (idx !== -1) {
            this.idx = idx;
            return this.children[idx];
        }
    }

    public focusPageNumber(idx: number) {
        if (this.children[idx]) {
            this.idx = idx;
            return this.children[idx];
        }
    }
}
