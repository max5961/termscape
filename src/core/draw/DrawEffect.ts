import type { DrawFn } from "../../Types.js";
import { background, clearBackground } from "./background.js";
import { borders } from "./borders.js";
import { line } from "./line.js";
import { titles } from "./titles.js";

export const DrawEffect = {
    background,
    clearBackground,
    borders,
    titles,
    line,

    standardBox: (core, canvas, isLowestLayer) => {
        DrawEffect.background(core, canvas, isLowestLayer);
        DrawEffect.borders(core, canvas);
        DrawEffect.titles(core, canvas);
    },
} as const satisfies Record<string, DrawFn>;
