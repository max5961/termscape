import type { DrawFn } from "../../Types.js";
import { DrawEffect } from "../../core/draw/DrawEffect.js";

export const Draw = {
    Box: (core, canvas, isLowestLayer) => {
        DrawEffect.standardBox(core, canvas, isLowestLayer);
    },

    Line: (core, canvas) => {
        DrawEffect.line(core, canvas);
    },

    Root: (_core, _canvas) => {},

    Text: (_core, _canvas) => {
        //
    },
} as const satisfies Record<string, DrawFn>;
