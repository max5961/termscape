import { type DrawInstructions, DrawEffect } from "../core/draw/DrawEffect.js";

export const Draw = {
    Box: (core, canvas) => {
        DrawEffect.standardBox(core, canvas);
    },

    Root: (_core, _canvas) => {},

    Text: (_core, _canvas) => {
        //
    },
} as const satisfies Record<string, DrawInstructions>;
