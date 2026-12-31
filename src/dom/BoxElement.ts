import { CoreElement } from "../core/CoreElement.js";
import { ParentDomElement } from "./ParentDomElement.js";
import { Specs } from "./specs/Specs.js";

export class BoxElement extends ParentDomElement<Specs.Box.Style, Specs.Box.Props> {
    /** @internal */
    public override readonly _core: CoreElement;

    constructor() {
        super();
        this._core = new CoreElement(this, Specs.Box);
    }
}
