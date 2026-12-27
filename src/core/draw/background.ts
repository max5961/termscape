import type { DrawFn } from "../../Types.js";

export const background: DrawFn = (core, canvas, isLowestLayer) => {
    if (!isLowestLayer || core.shadow.position === "absolute") {
        clearBackground(core, canvas);
    } else if (!core.shadow.backgroundColor && !core.shadow.backgroundStyle) {
        return;
    }

    const pen = canvas.getPen();
    const height = canvas.ygHeight;
    const width = canvas.ygWidth;

    pen.setStyle({ backgroundColor: core.shadow.backgroundColor });

    for (let y = 0; y < height; ++y) {
        pen.moveTo(0, y);
        pen.draw(" ", "r", width);
    }
};

export const clearBackground: DrawFn = (_core, canvas) => {
    const pen = canvas.getPen();
    for (let y = 0; y < canvas.ygHeight; ++y) {
        pen.moveTo(0, y);
        pen.draw(" ", "r", canvas.ygWidth);
    }
};
