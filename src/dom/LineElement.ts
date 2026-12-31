import { CoreElement } from "../core/CoreElement.js";
import { DomElementLeaf } from "./DomElementLeaf.js";
import { Specs } from "./specs/Specs.js";

export class LineElement extends DomElementLeaf<Specs.Line.Style, Specs.Line.Props> {
    /** @internal */
    public override readonly _core: CoreElement;

    constructor() {
        super();
        this._core = new CoreElement(this, Specs.Line);
        this._core.shadow.height = 1;
        this._core.shadow.width = 1;
        this._core.shadow.flexShrink = 0;
        this._core.shadow.flexGrow = 0;
    }
}
