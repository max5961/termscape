import {
    type DrawInstructions,
    DrawEffect,
} from "../core/compositor/effects/DrawEffect.js";

export const Draw = {
    Box: (core, canvas) => {
        DrawEffect.background(core, canvas);
        DrawEffect.borders(core, canvas);
    },

    Root: (core, canvas) => {
        DrawEffect.standardBox(core, canvas);
    },

    Text: (_core, _canvas) => {
        //
    },
} as const satisfies Record<string, DrawInstructions>;
