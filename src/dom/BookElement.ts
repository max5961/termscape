import { CoreElement } from "../core/CoreElement.js";
import { DomElement } from "./DomElement.js";
import { PageManager } from "./PageManager.js";
import { Specs } from "./specs/Specs.js";

export class BookElement extends DomElement<Specs.Box.Style, Specs.Box.Props> {
    protected override readonly _core: CoreElement;
    private readonly pages: DomElement[];
    private readonly members: Set<DomElement>;
    private manager: PageManager;

    constructor() {
        super();
        this._core = new CoreElement(this, Specs.Box);
        this.pages = [];
        this.members = new Set();
        this.manager = new PageManager();
    }

    public nextPage() {
        const page = this.manager.forward();
        this.updateCurrentPage(page);
    }

    public prevPage() {
        const page = this.manager.backward();
        this.updateCurrentPage(page);
    }

    public focusPage(page: DomElement) {
        const resolved = this.manager.focusPage(page);
        if (resolved) {
            this.updateCurrentPage(resolved);
        }
    }

    public focusPageNumber(idx: number) {
        const resolved = this.manager.focusPageNumber(idx);
        if (resolved) {
            this.updateCurrentPage(resolved);
        }
    }

    private updateCurrentPage(page?: DomElement) {
        page ??= this.manager.update(this.pages);
        if (page && page === this.firstElementChild) return;

        if (this.firstElementChild) {
            super.removeChild(this.firstElementChild);
        }

        if (page) {
            super.appendChild(page);
        }
    }

    public override appendChild(child: DomElement): void {
        if (this.members.has(child)) {
            this.removeChild(child);
        }
        this.members.add(child);
        this.pages.push(child);
        this.updateCurrentPage();
    }

    public override removeChild(child: DomElement): void {
        const idx = this.pages.indexOf(child);
        if (idx !== -1) {
            this.pages.splice(idx, 1);
        }
        this.members.delete(child);
        this.updateCurrentPage();
    }

    /** TODO */
    public override insertBefore(_child: DomElement, _beforeChild: DomElement): void {
        //
    }

    /** TODO */
    public override replaceChildren(
        _children: (DomElement | null | undefined)[],
        _freeRecursive?: boolean,
    ): void {
        //
    }
}
