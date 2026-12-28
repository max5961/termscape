import type { _Exclude } from "../util.js";
import type { IStyle } from "./style/IStyle.js";

type Border = {
    top: string;
    topLeft: string;
    topRight: string;
    left: string;
    right: string;
    bottom: string;
    bottomLeft: string;
    bottomRight: string;
};

export type BorderMap = [
    [string, string, string],
    [string, string, string],
    [string, string, string],
];

export function createBox(chars: BorderMap): Border {
    return {
        top: chars[0][1][0],
        topLeft: chars[0][0][0],
        topRight: chars[0][2][0],
        left: chars[1][0][0],
        right: chars[1][2][0],
        bottom: chars[2][1][0],
        bottomLeft: chars[2][0][0],
        bottomRight: chars[2][2][0],
    };
}

export const Borders = {
    round: createBox([
        ["╭", "─", "╮"],
        ["│", " ", "│"],
        ["╰", "─", "╯"],
    ]),

    bold: createBox([
        ["┏", "━", "┓"],
        ["┃", " ", "┃"],
        ["┗", "━", "┛"],
    ]),

    single: createBox([
        ["┌", "─", "┐"],
        ["│", " ", "│"],
        ["└", "─", "┘"],
    ]),

    double: createBox([
        ["╔", "═", "╗"],
        ["║", " ", "║"],
        ["╚", "═", "╝"],
    ]),
    doubleY: createBox([
        ["╒", "═", "╕"],
        ["│", " ", "│"],
        ["╘", "═", "╛"],
    ]),
    doubleX: createBox([
        ["╓", "─", "╖"],
        ["║", " ", "║"],
        ["╙", "─", "╜"],
    ]),
    classic1: createBox([
        ["+", "-", "+"],
        ["|", " ", "|"],
        ["+", "-", "+"],
    ]),
    classic2: createBox([
        ["/", "-", "\\"],
        ["|", " ", "|"],
        ["\\", "-", "/"],
    ]),
    block: createBox([
        ["█", "█", "█"],
        ["█", " ", "█"],
        ["█", "█", "█"],
    ]),
} as const;

export const TitleBorders = {
    ["strikethrough"]: {
        "─": { left: "", right: "" },
        "━": { left: "", right: "" },
        "═": { left: "", right: "" },
        "▀": { left: "", right: "" },
        "-": { left: "", right: "" },
    },
    ["capped"]: {
        "─": { left: "┤", right: "├" },
        "━": { left: "┫", right: "┣" },
        "═": { left: "╣", right: "╠" },
        "▀": { left: "", right: "" },
        "-": { left: "|", right: "|" },
    },
    ["capped-reverse"]: {
        "─": { left: "┼", right: "┼" },
        "━": { left: "╋", right: "╋" },
        "═": { left: "╬", right: "╬" },
        "▀": { left: "", right: "" },
        "-": { left: "+", right: "+" },
    },
    ["bracket-top"]: {
        "─": { left: "┘", right: "└" },
        "━": { left: "┛", right: "┗" },
        "═": { left: "╝", right: "╚" },
        "▀": { left: "█", right: "█" },
        "-": { left: "]", right: "[" },
    },

    ["bracket-bottom"]: {
        "─": { left: "┐", right: "┌" },
        "━": { left: "┓", right: "┏" },
        "═": { left: "╗", right: "╔" },
        "▀": { left: "", right: "" },
        "-": { left: "]", right: "[" },
    },
} as const;

export const getBorder = (key: keyof typeof Borders | BorderMap) => {
    if (Array.isArray(key)) {
        return createBox(key);
    }
    return Borders[key];
};

const BackgroundStyleMap = {
    default: " ",
    dotted: ".",
    dashed: "╱",
    backDashed: "╲",
    crossHatched: "╳",
    cross: "┼",
    crossBold: "╋",
    crossDouble: "╬",
    horizontal: "─",
    horizontalBold: "━",
    horizontalDouble: "═",
    vertical: "│",
    verticalBold: "┃",
    verticalDouble: "║",
    verticalDashed: "┆",
    verticalDashedBold: "┇",
    squares: "▫",
    circles: "◦",
    light: "░",
    medium: "▒",
    heavy: "▓",
    solid: "█",
} as const;

// .run(() => (box.style.backgroundStyle = { char: "╬" }))
// .run(() => (box.style.backgroundStyle = { char: "═" }))
// .run(() => (box.style.backgroundStyle = { char: "║" }))
// .run(() => (box.style.backgroundStyle = { char: "┆" }))
// .run(() => (box.style.backgroundStyle = { char: "┇" }))
// .run(() => (box.style.backgroundStyle = { char: "▪" }))
// .run(() => (box.style.backgroundStyle = { char: "▫" }))
// .run(() => (box.style.backgroundStyle = { char: "●" }))
// .run(() => (box.style.backgroundStyle = { char: "◦" }));

export type BackgroundStyle = _Exclude<keyof typeof BackgroundStyleMap, "default">;

export const BackgroundCharacter = (s: IStyle["backgroundStyle"]) => {
    if (typeof s === "string") {
        return BackgroundStyleMap[s] ?? BackgroundStyleMap.default;
    }
    return (s?.char ?? " ")[0];
};
