import type { DrawInstructions } from "./DrawEffect.js";

export const clearCanvas: DrawInstructions = (_core, canvas) => {
    const pen = canvas.getPen();
    for (let y = 0; y < canvas.ygHeight; ++y) {
        pen.moveTo(0, y);
        pen.draw(" ", "r", canvas.ygWidth);
    }
};
