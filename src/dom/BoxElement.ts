import { CoreElement } from "../core/CoreElement.js";
import { DefaultStyles } from "./DefaultStyles.js";
import { DomElement } from "./DomElement.js";
import { Draw } from "./Draw.js";
import type { DomProps, DomStyle } from "./types.js";

export class BoxElement extends DomElement<DomStyle.Box, DomProps.Box> {
    protected override readonly _core: CoreElement;

    constructor() {
        super();
        this._core = new CoreElement(this, DefaultStyles.Box, Draw.Box);
    }
}
