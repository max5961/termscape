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

function createMap<T extends string>(map: Record<T, BorderMap>): Record<string, T> {
    const result: Record<string, T> = {};
    for (const key in map) {
        const chars = map[key];
        for (let i = 0; i < chars.length; ++i) {
            for (let j = 0; j < chars[i].length; ++j) {
                const c = chars[i][j][0];
                if (c && c !== " ") {
                    result[c] = key;
                }
            }
        }
    }
    return result;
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
const doubleY: BorderMap = [
    ["╒", "═", "╕"],
    ["│", " ", "│"],
    ["╘", "═", "╛"],
] as const;
const doubleX: BorderMap = [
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

export const BorderHash = createMap<keyof typeof Boxes>({
    // include these but since there is overlap, include them first so that overlapping
    // characters overwrite their values with non ambiguous border types
    round,
    doubleX,
    doubleY,

    single,
    bold,
    double,
    classic1,
    classic2,
    block,
});
