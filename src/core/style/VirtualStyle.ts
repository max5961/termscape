import { Fallback } from "./FallbackMap.js";
import type { ShadowStyle } from "./ShadowStyle.js";
import type {
    IMiddleStyle,
    INarrowStyle,
    IShadowStyle,
    IStyle,
    IWideStyle,
} from "./IStyle.js";
import type { RequiredPartial } from "./types.js";

export class VirtualStyle implements RequiredPartial<IStyle> {
    private __values: IStyle;
    private __defaults: Readonly<IStyle>;
    private __active: Set<keyof IStyle>;
    private __shadow: IShadowStyle;

    constructor(defaults: IStyle, shadow: ShadowStyle) {
        this.__defaults = defaults;
        this.__values = {};
        this.__active = new Set();
        this.__shadow = shadow;

        for (const key in this.__defaults) {
            // @ts-expect-error the key/value correlation is valid
            this[key] = this.__defaults[key];
        }
    }

    private __trackActive(style: keyof IStyle, value: any) {
        if (value === undefined) {
            this.__active.delete(style);
        } else {
            this.__active.add(style);
        }
    }

    private __getFallbackValueFromNarrow<T extends keyof INarrowStyle>(
        style: T,
    ): INarrowStyle[T] {
        // prettier-ignore
        return (
            this.__values[Fallback.narrowToMiddle.get(style as any) ?? ""] ??
            this.__values[Fallback.narrowToWide.get(style) ?? ""]
        ) as INarrowStyle[T];
    }

    private __getFallbackValueFromMiddle<T extends keyof IMiddleStyle>(
        style: T,
    ): IMiddleStyle[T] {
        // prettier-ignore
        return (
            this.__values[Fallback.middleToWide.get(style as any) ?? ""]
        ) as IMiddleStyle[T];
    }

    private __resolveMiddle<T extends keyof IMiddleStyle>(
        style: T,
        value: IMiddleStyle[T],
    ) {
        if (value === undefined) {
            value = this.__getFallbackValueFromMiddle(style);
        }
        this.__trackActive(style, value);
        return value;
    }

    private __setNarrowDirectly<T extends keyof INarrowStyle>(
        style: T,
        value: INarrowStyle[T],
    ) {
        const resolvedVirtual = value === undefined ? this.__defaults[style] : value;
        const resolvedShadow =
            resolvedVirtual === undefined
                ? this.__getFallbackValueFromNarrow(style)
                : resolvedVirtual;

        this.__trackActive(style, resolvedVirtual);
        if (this.__values[style] !== resolvedVirtual) {
            this.__values[style] = resolvedVirtual;
            this.__shadow[style] = resolvedShadow;
        }
    }

    private __refreshNarrowIndirectly<T extends keyof INarrowStyle>(style: T) {
        if (this.__values[style] !== undefined) return;
        this.__shadow[style] = this.__getFallbackValueFromNarrow(style);
    }

    private __resolveIndependent<T extends keyof IWideStyle | keyof IShadowStyle>(
        style: T,
        value: any,
    ) {
        if (value === undefined) {
            value = this.__defaults[style] as any;
        }
        this.__trackActive(style, value);
        return value;
    }

    private __setIndependent<T extends keyof IShadowStyle>(
        style: T,
        value: IShadowStyle[T],
    ) {
        const resolvedVirtual = this.__resolveIndependent(style, value);
        this.__trackActive(style, resolvedVirtual);
        if (this.__values[style] !== resolvedVirtual) {
            this.__values[style] = resolvedVirtual;
            this.__shadow[style] = resolvedVirtual;
        }
    }

    public __setStyle(next: IStyle): void {
        const nextKeys = Object.keys(next) as (keyof IStyle)[];
        const active = this.__getActiveKeys();

        for (const k of active) {
            // @ts-expect-error the key/value correlation is valid
            this[k] = next[k];

            if (next[k] === undefined) {
                if (k in this.__defaults) {
                    // @ts-expect-error the key/value correlation is valid
                    this[k] = this.__defaults[k];
                } else {
                    this.__active.delete(k);
                }
            }
        }

        for (const k of nextKeys) {
            if (this.__active.has(k)) continue; // taken care of in prev block
            // @ts-expect-error the key/value correlation is valid
            this[k] = next[k];
            if (next[k] !== undefined) {
                this.__active.add(k);
            }
        }
    }

    public __getValues() {
        return this.__values;
    }

    public __getActiveKeys() {
        return [...this.__active.values()];
    }

    private __shorthandIsEqual<T>(a: T | T[], b: T | T[]) {
        if (!Array.isArray(a) || !Array.isArray(b)) {
            return a === b;
        }

        if (a.length !== b.length) return false;
        for (let i = 0; i < a.length; ++i) {
            if (a[i] !== b[i]) return false;
        }

        return true;
    }

    private __expandShorthand<T>(v: T | T[]) {
        let top: T;
        let right: T;
        let bottom: T;
        let left: T;

        if (!Array.isArray(v)) {
            top = right = bottom = left = v;
        } else {
            [top, right, bottom, left] = v;
            right ??= top;
            bottom ??= top;
            left ??= right;
        }
        return [top, right, bottom, left];
    }

    get height() {
        return this.__values.height;
    }
    set height(v) {
        this.__setIndependent("height", v);
    }

    get width() {
        return this.__values.width;
    }
    set width(v) {
        this.__setIndependent("width", v);
    }

    get minHeight() {
        return this.__values.minHeight;
    }
    set minHeight(v) {
        this.__setIndependent("minHeight", v);
    }

    get minWidth() {
        return this.__values.minWidth;
    }
    set minWidth(v) {
        this.__setIndependent("minWidth", v);
    }

    get margin() {
        return this.__values.margin;
    }
    set margin(v) {
        const resolved = this.__resolveIndependent("margin", v);
        if (this.__values.margin === resolved) return;
        this.__values.margin = resolved;
        this.__refreshNarrowIndirectly("marginTop");
        this.__refreshNarrowIndirectly("marginRight");
        this.__refreshNarrowIndirectly("marginLeft");
        this.__refreshNarrowIndirectly("marginBottom");
    }

    get marginX() {
        return this.__values.marginX;
    }
    set marginX(v) {
        const resolved = this.__resolveMiddle("marginX", v);
        if (this.__values.marginX === resolved) return;

        this.__values.marginX = resolved;
        this.__refreshNarrowIndirectly("marginLeft");
        this.__refreshNarrowIndirectly("marginRight");
    }

    get marginY() {
        return this.__values.marginY;
    }
    set marginY(v) {
        const resolved = this.__resolveMiddle("marginY", v);
        if (this.__values.marginY === resolved) return;

        this.__values.marginY = resolved;
        this.__refreshNarrowIndirectly("marginTop");
        this.__refreshNarrowIndirectly("marginBottom");
    }

    get marginTop() {
        return this.__values.marginTop;
    }
    set marginTop(v) {
        this.__setNarrowDirectly("marginTop", v);
    }

    get marginBottom() {
        return this.__values.marginBottom;
    }
    set marginBottom(v) {
        this.__setNarrowDirectly("marginBottom", v);
    }

    get marginLeft() {
        return this.__values.marginLeft;
    }
    set marginLeft(v) {
        this.__setNarrowDirectly("marginLeft", v);
    }

    get marginRight() {
        return this.__values.marginRight;
    }
    set marginRight(v) {
        this.__setNarrowDirectly("marginRight", v);
    }

    get padding() {
        return this.__values.padding;
    }
    set padding(v) {
        const resolved = this.__resolveIndependent("padding", v);
        if (this.__values.padding === resolved) return;

        this.__values.padding = resolved;
        this.__refreshNarrowIndirectly("paddingTop");
        this.__refreshNarrowIndirectly("paddingRight");
        this.__refreshNarrowIndirectly("paddingBottom");
        this.__refreshNarrowIndirectly("paddingLeft");
    }

    get paddingX() {
        return this.__values.paddingX;
    }
    set paddingX(v) {
        const resolved = this.__resolveMiddle("paddingX", v);
        if (this.__values.paddingX === resolved) return;

        this.__values.paddingX = resolved;
        this.__refreshNarrowIndirectly("paddingLeft");
        this.__refreshNarrowIndirectly("paddingRight");
    }

    get paddingY() {
        return this.__values.paddingY;
    }
    set paddingY(v) {
        const resolved = this.__resolveMiddle("paddingY", v);
        if (this.__values.paddingY === resolved) return;

        this.__values.paddingY = resolved;
        this.__refreshNarrowIndirectly("paddingTop");
        this.__refreshNarrowIndirectly("paddingBottom");
    }

    get paddingTop() {
        return this.__values.paddingTop;
    }
    set paddingTop(v) {
        this.__setNarrowDirectly("paddingTop", v);
    }

    get paddingBottom() {
        return this.__values.paddingBottom;
    }
    set paddingBottom(v) {
        this.__setNarrowDirectly("paddingBottom", v);
    }

    get paddingLeft() {
        return this.__values.paddingLeft;
    }
    set paddingLeft(v) {
        this.__setNarrowDirectly("paddingLeft", v);
    }

    get paddingRight() {
        return this.__values.paddingRight;
    }
    set paddingRight(v) {
        this.__setNarrowDirectly("paddingRight", v);
    }

    get position() {
        return this.__values.position;
    }
    set position(v) {
        this.__setIndependent("position", v);
    }

    get display() {
        return this.__values.display;
    }
    set display(v) {
        this.__setIndependent("display", v);
    }

    get flexGrow() {
        return this.__values.flexGrow;
    }
    set flexGrow(v) {
        this.__setIndependent("flexGrow", v);
    }

    get flexShrink() {
        return this.__values.flexShrink;
    }
    set flexShrink(v) {
        // `flexShrink` must always be recalculated
        const resolved = this.__resolveIndependent("flexShrink", v);
        this.__values.flexShrink = resolved;
        this.__shadow.flexShrink = resolved;
    }

    get flexDirection() {
        return this.__values.flexDirection;
    }
    set flexDirection(v) {
        this.__setIndependent("flexDirection", v);
    }

    get flexBasis() {
        return this.__values.flexBasis;
    }
    set flexBasis(v) {
        this.__setIndependent("flexBasis", v);
    }

    get flexWrap() {
        return this.__values.flexWrap;
    }
    set flexWrap(v) {
        this.__setIndependent("flexWrap", v);
    }

    get alignItems() {
        return this.__values.alignItems;
    }
    set alignItems(v) {
        this.__setIndependent("alignItems", v);
    }

    get alignSelf() {
        return this.__values.alignSelf;
    }
    set alignSelf(v) {
        this.__setIndependent("alignSelf", v);
    }

    get alignContent() {
        return this.__values.alignContent;
    }
    set alignContent(v) {
        this.__setIndependent("alignContent", v);
    }

    get justifyContent() {
        return this.__values.justifyContent;
    }
    set justifyContent(v) {
        this.__setIndependent("justifyContent", v);
    }

    get gap() {
        return this.__values.gap;
    }
    set gap(v) {
        const resolved = this.__resolveIndependent("gap", v);
        if (this.__values.gap === resolved) return;

        this.__values.gap = resolved;
        this.__refreshNarrowIndirectly("rowGap");
        this.__refreshNarrowIndirectly("columnGap");
    }

    get columnGap() {
        return this.__values.columnGap;
    }
    set columnGap(v) {
        this.__setNarrowDirectly("columnGap", v);
    }

    get rowGap() {
        return this.__values.rowGap;
    }
    set rowGap(v) {
        this.__setNarrowDirectly("rowGap", v);
    }

    get zIndex() {
        return this.__values.zIndex;
    }
    set zIndex(v) {
        this.__setIndependent("zIndex", v);
    }

    get backgroundColor() {
        return this.__values.backgroundColor;
    }
    set backgroundColor(v) {
        this.__setIndependent("backgroundColor", v);
    }

    get backgroundStyle() {
        return this.__values.backgroundStyle;
    }
    set backgroundStyle(v) {
        this.__setIndependent("backgroundStyle", v);
    }

    get backgroundStyleColor() {
        return this.__values.backgroundStyleColor;
    }
    set backgroundStyleColor(v) {
        this.__setIndependent("backgroundStyleColor", v);
    }

    get clearBackground() {
        return this.__values.clearBackground;
    }
    set clearBackground(v) {
        this.__setIndependent("clearBackground", v);
    }

    get overflow() {
        return this.__values.overflow;
    }
    set overflow(v) {
        const resolved = this.__resolveIndependent("overflow", v);
        if (this.__values.overflow === resolved) return;

        this.__values.overflow = resolved;
        this.__refreshNarrowIndirectly("overflowX");
        this.__refreshNarrowIndirectly("overflowY");
    }

    get overflowX() {
        return this.__values.overflowX;
    }
    set overflowX(v) {
        this.__setIndependent("overflowX", v);
    }

    get overflowY() {
        return this.__values.overflowY;
    }
    set overflowY(v) {
        this.__setIndependent("overflowY", v);
    }

    get borderStyle() {
        return this.__values.borderStyle;
    }
    set borderStyle(v) {
        const resolved = this.__resolveIndependent("borderStyle", v);
        if (this.__values.borderStyle === resolved) return;

        this.__values.borderStyle = resolved;
        this.__shadow.borderStyle = resolved;

        // this is a problem because it breaks our rule...so we are now assigning
        // borderStyle values to what should be booleans....the benefit is that
        // we SHOULD make it borderTopStyle instead of borderTop and this would
        // technically be more versatile, while also going along with the current
        // design flow
        this.__refreshNarrowIndirectly("borderTop");
        this.__refreshNarrowIndirectly("borderBottom");
        this.__refreshNarrowIndirectly("borderLeft");
        this.__refreshNarrowIndirectly("borderRight");
    }

    get borderTop() {
        return this.__values.borderTop;
    }
    set borderTop(v) {
        this.__setNarrowDirectly("borderTop", v);
    }

    get borderBottom() {
        return this.__values.borderBottom;
    }
    set borderBottom(v) {
        this.__setNarrowDirectly("borderBottom", v);
    }

    get borderLeft() {
        return this.__values.borderLeft;
    }
    set borderLeft(v) {
        this.__setNarrowDirectly("borderLeft", v);
    }

    get borderRight() {
        return this.__values.borderRight;
    }
    set borderRight(v) {
        this.__setNarrowDirectly("borderRight", v);
    }

    get borderColor() {
        return this.__values.borderColor;
    }
    set borderColor(v) {
        const resolved = this.__resolveIndependent("borderColor", v);
        if (this.__values.borderColor === resolved) return;

        this.__values.borderColor = resolved;
        this.__refreshNarrowIndirectly("borderTopColor");
        this.__refreshNarrowIndirectly("borderBottomColor");
        this.__refreshNarrowIndirectly("borderLeftColor");
        this.__refreshNarrowIndirectly("borderRightColor");
    }

    get borderTopColor() {
        return this.__values.borderTopColor;
    }
    set borderTopColor(v) {
        this.__setNarrowDirectly("borderTopColor", v);
    }

    get borderBottomColor() {
        return this.__values.borderBottomColor;
    }
    set borderBottomColor(v) {
        this.__setNarrowDirectly("borderBottomColor", v);
    }

    get borderLeftColor() {
        return this.__values.borderLeftColor;
    }
    set borderLeftColor(v) {
        this.__setNarrowDirectly("borderLeftColor", v);
    }

    get borderRightColor() {
        return this.__values.borderRightColor;
    }
    set borderRightColor(v) {
        this.__setNarrowDirectly("borderRightColor", v);
    }

    get borderDimColor() {
        return this.__values.borderDimColor;
    }
    set borderDimColor(v) {
        const resolved = this.__resolveIndependent("borderDimColor", v);
        if (this.__values.borderDimColor === resolved) return;

        this.__values.borderDimColor = resolved;
        this.__refreshNarrowIndirectly("borderTopDimColor");
        this.__refreshNarrowIndirectly("borderBottomDimColor");
        this.__refreshNarrowIndirectly("borderLeftDimColor");
        this.__refreshNarrowIndirectly("borderRightDimColor");
    }

    get borderTopDimColor() {
        return this.__values.borderTopDimColor;
    }
    set borderTopDimColor(v) {
        this.__setNarrowDirectly("borderTopDimColor", v);
    }

    get borderBottomDimColor() {
        return this.__values.borderBottomDimColor;
    }
    set borderBottomDimColor(v) {
        this.__setNarrowDirectly("borderBottomDimColor", v);
    }

    get borderLeftDimColor() {
        return this.__values.borderLeftDimColor;
    }
    set borderLeftDimColor(v) {
        this.__setNarrowDirectly("borderLeftDimColor", v);
    }

    get borderRightDimColor() {
        return this.__values.borderRightDimColor;
    }
    set borderRightDimColor(v) {
        this.__setNarrowDirectly("borderRightDimColor", v);
    }

    get color() {
        return this.__values.color;
    }
    set color(v) {
        this.__setIndependent("color", v);
    }
    //
    // backgroundColor overlaps that of regular styles

    get dimColor() {
        return this.__values.dimColor;
    }
    set dimColor(v) {
        this.__setIndependent("dimColor", v);
    }

    get bold() {
        return this.__values.bold;
    }
    set bold(v) {
        this.__setIndependent("bold", v);
    }

    get italic() {
        return this.__values.italic;
    }
    set italic(v) {
        this.__setIndependent("italic", v);
    }

    get underline() {
        return this.__values.underline;
    }
    set underline(v) {
        this.__setIndependent("underline", v);
    }

    get strikethrough() {
        return this.__values.strikethrough;
    }
    set strikethrough(v) {
        this.__setIndependent("strikethrough", v);
    }

    get wrap() {
        return this.__values.wrap;
    }
    set wrap(v) {
        this.__setIndependent("wrap", v);
    }

    get align() {
        return this.__values.align;
    }
    set align(v) {
        this.__setIndependent("align", v);
    }

    get imagePositive() {
        return this.__values.imagePositive;
    }
    set imagePositive(v) {
        this.__setIndependent("imagePositive", v);
    }

    get imageNegative() {
        return this.__values.imageNegative;
    }
    set imageNegative(v) {
        this.__setIndependent("imageNegative", v);
    }

    get lineStyle() {
        return this.__values.lineStyle;
    }
    set lineStyle(v) {
        this.__setIndependent("lineStyle", v);
    }

    get connect() {
        return this.__values.connect;
    }
    set connect(v) {
        this.__setIndependent("connect", v);
    }
}
