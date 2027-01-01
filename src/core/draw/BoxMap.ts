import type { _Exclude } from "../../util.js";
import type { IStyle } from "../style/IStyle.js";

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
    } as const;
}

function createCharSet(...borders: BorderMap[]): Set<string> {
    const set = new Set<string>();
    for (const border of borders) {
        for (let i = 0; i < border.length; ++i) {
            for (let j = 0; j < border[i].length; ++j) {
                const c = border[i][j][0];
                if (c && c !== " ") {
                    set.add(c);
                }
            }
        }
    }
    return set;
}

const round: BorderMap = [
    ["╭", "─", "╮"],
    ["│", " ", "│"],
    ["╰", "─", "╯"],
] as const;
const single: BorderMap = [
    ["┌", "─", "┐"],
    ["│", " ", "│"],
    ["└", "─", "┘"],
] as const;
const bold: BorderMap = [
    ["┏", "━", "┓"],
    ["┃", " ", "┃"],
    ["┗", "━", "┛"],
] as const;
const double: BorderMap = [
    ["╔", "═", "╗"],
    ["║", " ", "║"],
    ["╚", "═", "╝"],
] as const;
const doubleX: BorderMap = [
    ["╒", "═", "╕"],
    ["│", " ", "│"],
    ["╘", "═", "╛"],
] as const;
const doubleY: BorderMap = [
    ["╓", "─", "╖"],
    ["║", " ", "║"],
    ["╙", "─", "╜"],
] as const;
const classic1: BorderMap = [
    ["+", "-", "+"],
    ["|", " ", "|"],
    ["+", "-", "+"],
] as const;
const classic2: BorderMap = [
    ["/", "-", "\\"],
    ["|", " ", "|"],
    ["\\", "-", "/"],
] as const;
const block: BorderMap = [
    ["█", "█", "█"],
    ["█", " ", "█"],
    ["█", "█", "█"],
] as const;

export const Boxes = {
    round: createBox(round),
    single: createBox(single),
    bold: createBox(bold),
    double: createBox(double),
    doubleY: createBox(doubleY),
    doubleX: createBox(doubleX),
    classic1: createBox(classic1),
    classic2: createBox(classic2),
    block: createBox(block),
} as const;

export const borderCharSet = createCharSet(
    round,
    single,
    bold,
    double,
    doubleY,
    doubleX,
    classic1,
    classic2,
    block,
);

export const Connectors: Record<
    keyof typeof Boxes,
    {
        left: string;
        right: string;
        top: string;
        bottom: string;
        tbConnect: string;
        lrConnect: string;
    }
> = {
    round: {
        top: "┬",
        bottom: "┴",
        left: "├",
        right: "┤",
        tbConnect: "┼",
        lrConnect: "┼",
    },

    single: {
        top: "┬",
        bottom: "┴",
        left: "├",
        right: "┤",
        tbConnect: "┼",
        lrConnect: "┼",
    },

    bold: {
        top: "┳",
        bottom: "┻",
        right: "┫",
        left: "┣",
        tbConnect: "╋",
        lrConnect: "╋",
    },

    double: {
        top: "╦",
        bottom: "╩",
        left: "╠",
        right: "╣",
        tbConnect: "╬",
        lrConnect: "╬",
    },

    doubleX: {
        top: "╤",
        bottom: "╧",
        right: "╡",
        left: "╞",
        tbConnect: "╪",
        lrConnect: "╪",
    },

    doubleY: {
        top: "╥",
        bottom: "╨",
        left: "╟",
        right: "╢",
        tbConnect: "╫",
        lrConnect: "╫",
    },

    classic1: {
        top: "+",
        bottom: "+",
        right: "+",
        left: "+",
        tbConnect: "+",
        lrConnect: "+",
    },

    classic2: {
        top: "+",
        bottom: "+",
        right: "+",
        left: "+",
        tbConnect: "+",
        lrConnect: "+",
    },

    block: {
        top: "█",
        bottom: "█",
        right: "█",
        left: "█",
        tbConnect: "█",
        lrConnect: "█",
    },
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

export const BackgroundStyleMap = {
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

export type BackgroundStyle = _Exclude<keyof typeof BackgroundStyleMap, "default">;

export const BackgroundCharacter = (s: IStyle["backgroundStyle"]) => {
    if (typeof s === "string") {
        return BackgroundStyleMap[s] ?? BackgroundStyleMap.default;
    }
    return (s?.char ?? " ")[0];
};

export const LineCharacterRow = (s: IStyle["lineStyle"]) => {
    if (s === "inherit") return;
    if (typeof s !== "string") {
        return (s?.row ?? Boxes.single.top)[0];
    }

    if (s === "classic") return Boxes.classic1.top;
    return Boxes[s as keyof typeof Boxes].top;
};

export const LineCharacterCol = (s: IStyle["lineStyle"]) => {
    if (s === "inherit") return;
    if (typeof s !== "string") {
        return (s?.col ?? Boxes.single.left)[0];
    }
    if (s === "classic") return Boxes.classic1.left;
    return Boxes[s as keyof typeof Boxes].left;
};
