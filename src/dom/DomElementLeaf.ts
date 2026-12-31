import type { IStyle } from "../core/style/IStyle.js";
import { CoreElement } from "../core/CoreElement.js";
import type { IProps } from "../core/props/IProps.js";
import { DomElement } from "./DomElement.js";

export abstract class DomElementLeaf<
    S extends keyof IStyle = keyof IStyle,
    P extends keyof IProps = keyof IProps,
> extends DomElement<S, P> {
    /** @internal */
    public abstract override readonly _core: CoreElement;

    public override appendChild(_child: DomElement): void {}
    public override removeChild(_child: DomElement): void {}
    public override insertBefore(_child: DomElement, _beforeChild: DomElement): void {}
    public override replaceChildren(
        _nextChildren: (DomElement | undefined | null)[],
    ): void {}
}
