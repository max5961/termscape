import type { Canvas } from "../../canvas/Canvas.js";
import type { CoreElement } from "../../CoreElement.js";
import { background } from "./background.js";
import { borders } from "./borders.js";

export type DrawInstructions = (core: CoreElement, canvas: Canvas) => unknown;

export const DrawEffect = {
    background,
    borders,

    standardBox: (core, canvas) => {
        DrawEffect.background(core, canvas);
        DrawEffect.borders(core, canvas);
    },
} as const satisfies Record<string, DrawInstructions>;

export const createDrawInstructions = (
    ...args: (keyof typeof DrawEffect)[]
): DrawInstructions => {
    return (core, canvas) => {
        for (const arg of args) {
            DrawEffect[arg as keyof typeof DrawEffect](core, canvas);
        }
    };
};
