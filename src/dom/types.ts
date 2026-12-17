import type {
    ICoreProps,
    IProps,
    IRootProps,
    ITitleProps,
} from "../core/props/IProps.js";
import type {
    IBackgroundStyle,
    IDimensionStyle,
    IEdgeStyle,
    IFlexStyle,
    IGapStyle,
    IMarginStyle,
    IOverflowStyle,
    IStyle,
    ITextStyle,
} from "../core/style/IStyle.js";

export type Style<T extends keyof IStyle> = Pick<IStyle, T>;

export namespace DomStyle {
    export type Box =
        | keyof IDimensionStyle
        | keyof IMarginStyle
        | keyof IFlexStyle
        | keyof IGapStyle
        | keyof IBackgroundStyle
        | keyof IOverflowStyle
        | keyof IEdgeStyle;

    export type Text = keyof ITextStyle;
}

export type Props<T extends keyof IProps> = Pick<IProps, T>;

export namespace DomProps {
    export type Root = keyof ICoreProps | keyof IRootProps;
    export type Box = keyof ICoreProps | keyof ITitleProps;
    export type Text = keyof ICoreProps;
}
