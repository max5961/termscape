import type { DrawFn } from "../../Types.js";
import { DrawEffect } from "../../core/draw/DrawEffect.js";

export const Draw = {
    Box: (core, canvas, isLowestLayer) => {
        DrawEffect.standardBox(core, canvas, isLowestLayer);
    },

    Root: (_core, _canvas) => {},

    Text: (_core, _canvas) => {
        //
    },
} as const satisfies Record<string, DrawFn>;
