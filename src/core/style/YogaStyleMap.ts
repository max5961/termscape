import { Yg as YG } from "../../Constants.js";
import { BiMap, type BiMapKey } from "../../util.js";

export type FlexDirection = BiMapKey<typeof YogaFlexDirection>;
/** Default to "row", YG.FLEX_DIRECTION_ROW */
export const YogaFlexDirection = new BiMap(["row", YG.FLEX_DIRECTION_ROW], {
    ["row"]: YG.FLEX_DIRECTION_ROW,
    ["row-reverse"]: YG.FLEX_DIRECTION_ROW_REVERSE,
    ["column"]: YG.FLEX_DIRECTION_COLUMN,
    ["column-reverse"]: YG.FLEX_DIRECTION_COLUMN_REVERSE,
});

export type FlexWrap = BiMapKey<typeof YogaFlexWrap>;
/** Default to "nowrap", YG.WRAP_NO_WRAP */
export const YogaFlexWrap = new BiMap(["nowrap", YG.WRAP_NO_WRAP], {
    ["wrap"]: YG.WRAP_WRAP,
    ["nowrap"]: YG.WRAP_NO_WRAP,
    ["wrap-reverse"]: YG.WRAP_WRAP_REVERSE,
});

export type AlignItems = BiMapKey<typeof YogaAlignItems>;
/** Default to "stretch", YG.ALIGN_STRETCH */
export const YogaAlignItems = new BiMap(["stretch", YG.ALIGN_STRETCH], {
    ["stretch"]: YG.ALIGN_STRETCH,
    ["flex-start"]: YG.ALIGN_FLEX_START,
    ["center"]: YG.ALIGN_CENTER,
    ["flex-end"]: YG.ALIGN_FLEX_END,
    ["baseline"]: YG.ALIGN_BASELINE,
});

export type AlignSelf = BiMapKey<typeof YogaAlignSelf>;
/** Default to "auto", YG.ALIGN_AUTO */
export const YogaAlignSelf = new BiMap(["auto", YG.ALIGN_AUTO], {
    ["auto"]: YG.ALIGN_AUTO,
    ["flex-start"]: YG.ALIGN_FLEX_START,
    ["center"]: YG.ALIGN_CENTER,
    ["flex-end"]: YG.ALIGN_FLEX_END,
    ["stretch"]: YG.ALIGN_STRETCH,
    ["baseline"]: YG.ALIGN_BASELINE,
});

export type JustifyContent = BiMapKey<typeof YogaJustifyContent>;
/** Default to "flex-start", YG.JUSTIFY_FLEX_START */
export const YogaJustifyContent = new BiMap(["flex-start", YG.JUSTIFY_FLEX_START], {
    ["flex-start"]: YG.JUSTIFY_FLEX_START,
    ["center"]: YG.JUSTIFY_CENTER,
    ["flex-end"]: YG.JUSTIFY_FLEX_END,
    ["space-between"]: YG.JUSTIFY_SPACE_BETWEEN,
    ["space-around"]: YG.JUSTIFY_SPACE_AROUND,
    ["space-evenly"]: YG.JUSTIFY_SPACE_EVENLY,
});

export type AlignContent = BiMapKey<typeof YogaAlignContent>;
/** Default to "flex-start", YG.ALIGN_FLEX_START */
export const YogaAlignContent = new BiMap(["flex-start", YG.ALIGN_FLEX_START], {
    ["flex-start"]: YG.ALIGN_FLEX_START,
    ["center"]: YG.ALIGN_CENTER,
    ["flex-end"]: YG.ALIGN_FLEX_END,
    ["space-between"]: YG.ALIGN_SPACE_BETWEEN,
    ["space-around"]: YG.ALIGN_SPACE_AROUND,
});
