import { BiMap } from "../../util.js";
import type { IMiddleStyle, INarrowStyle, IWideStyle } from "./IStyle.js";

const __middleToWide = {
    marginX: "margin",
    marginY: "margin",
    paddingX: "padding",
    paddingY: "padding",
} as const satisfies { [_ in keyof IMiddleStyle]: keyof IWideStyle };

const __narrowToWide = {
    marginTop: "margin",
    marginBottom: "margin",
    marginLeft: "margin",
    marginRight: "margin",
    paddingTop: "padding",
    paddingBottom: "padding",
    paddingLeft: "padding",
    paddingRight: "padding",
    columnGap: "gap",
    rowGap: "gap",
    overflowX: "overflow",
    overflowY: "overflow",
    borderTop: "borderStyle",
    borderBottom: "borderStyle",
    borderLeft: "borderStyle",
    borderRight: "borderStyle",
    borderTopColor: "borderColor",
    borderBottomColor: "borderColor",
    borderLeftColor: "borderColor",
    borderRightColor: "borderColor",
    borderTopDimColor: "borderDimColor",
    borderBottomDimColor: "borderDimColor",
    borderLeftDimColor: "borderDimColor",
    borderRightDimColor: "borderDimColor",
} as const satisfies { [_ in keyof INarrowStyle]: keyof IWideStyle };

const __narrowToMiddle = {
    marginTop: "marginY",
    marginBottom: "marginY",
    marginLeft: "marginX",
    marginRight: "marginX",
    paddingTop: "paddingY",
    paddingBottom: "paddingY",
    paddingLeft: "paddingX",
    paddingRight: "paddingX",
} as const satisfies { [_ in keyof INarrowStyle]: keyof IMiddleStyle };

export const Fallback = {
    narrowToWide: new BiMap(__narrowToWide),
    narrowToMiddle: new BiMap(__narrowToMiddle),
    middleToWide: new BiMap(__narrowToWide),
} as const;
