import type { Canvas } from "../canvas/Canvas.js";
import type { CoreElement } from "../CoreElement.js";
import { background } from "./background.js";
import { borders } from "./borders.js";
import { titles } from "./titles.js";

export type DrawInstructions = (
    core: CoreElement,
    ...args: Parameters<DrawMethod>
) => unknown;

export type DrawMethod = (canvas: Canvas, isLowestLayer?: boolean) => unknown;

export const DrawEffect = {
    background,
    borders,
    titles,

    standardBox: (core, canvas) => {
        DrawEffect.background(core, canvas);
        DrawEffect.borders(core, canvas);
        DrawEffect.titles(core, canvas);
    },
} as const satisfies Record<string, DrawInstructions>;
