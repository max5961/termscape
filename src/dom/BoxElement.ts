import { CoreElement } from "../core/CoreElement.js";
import { DomElement } from "./DomElement.js";
import { Specs } from "./specs/Specs.js";

export class BoxElement extends DomElement<Specs.Box.Style, Specs.Box.Props> {
    protected override readonly _core: CoreElement;

    constructor() {
        super();
        this._core = new CoreElement(this, Specs.Box);
    }
}
