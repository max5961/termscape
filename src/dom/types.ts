import type { ICoreProps, IProps, ITitleProps } from "../core/props/IProps.js";
import type {
    IBackgroundStyle,
    IDimensionStyle,
    IEdgeStyle,
    IFlexStyle,
    IGapStyle,
    IMarginStyle,
    IOverflowStyle,
    IPaddingStyle,
    IStyle,
    ITextStyle,
} from "../core/style/IStyle.js";
import type { DrawFn } from "../Types.js";
import type { _Omit } from "../util.js";
import { DomElement } from "./DomElement.js";
import type { DomElementLeaf } from "./DomElementLeaf.js";

export type Configure<
    S extends keyof IStyle = keyof IStyle,
    P extends keyof IProps = keyof IProps,
    E extends DomElement = DomElement,
> = {
    style?: Style<S>;
    props?: Props<P>;
    children?: DomElement[] | (() => DomElement[]);
    setup?: (self: E) => unknown;
    parent?: DomElement;
};

export type ConfigureLeaf<
    S extends keyof IStyle = keyof IStyle,
    P extends keyof IProps = keyof IProps,
    E extends DomElementLeaf = DomElementLeaf,
> = _Omit<Configure<S, P, E>, "children">;

export type ConfigureWith<
    W extends object,
    S extends keyof IStyle = keyof IStyle,
    P extends keyof IProps = keyof IProps,
    E extends DomElement = DomElement,
> = Configure<S, P, E> & W;

// export type ConfigureElement<
//     S extends keyof IStyle = keyof IStyle,
//     P extends keyof IProps = keyof IProps,
//     E extends ParentDomElement = ParentDomElement<S, P>,
// > = {
//     style?: Style<S>;
//     props?: Props<P>;
//     setup?: (self: E) => unknown;
//     children?: DomElement[] | (() => DomElement[]);
//     parent?: ParentDomElement;
// };

export type ShellSpec = {
    DefaultStyle: IStyle;
    DefaultProps: IProps;
    Draw: DrawFn;
};

export type Style<T extends keyof IStyle> = Pick<IStyle, T>;
export type Props<T extends keyof IProps> = Pick<IProps, T>;

export namespace DomStyle {
    export type Box =
        | keyof IDimensionStyle
        | keyof IPaddingStyle
        | keyof IMarginStyle
        | keyof IFlexStyle
        | keyof IGapStyle
        | keyof IBackgroundStyle
        | keyof IOverflowStyle
        | keyof IEdgeStyle;

    export type Root = keyof IBackgroundStyle;

    export type Text = keyof ITextStyle;

    // IEdgeStyle is a placeholder for now
    export type Line = keyof IEdgeStyle;
}

export namespace DomProps {
    export type Box = keyof ICoreProps | keyof ITitleProps;

    export type Root = keyof ICoreProps;

    export type Text = keyof ICoreProps;

    export type Line = keyof ICoreProps;
}
