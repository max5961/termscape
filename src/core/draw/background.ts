import type { DrawInstructions } from "./DrawEffect.js";

export const background: DrawInstructions = (core, canvas) => {
    if (!core.shadow.backgroundColor && !core.shadow.backgroundStyle) return;

    const pen = canvas.getPen();
    const height = canvas.ygHeight;
    const width = canvas.ygWidth;

    pen.setStyle({ backgroundColor: core.shadow.backgroundColor });

    for (let y = 0; y < height; ++y) {
        pen.moveTo(0, y);
        pen.draw(" ", "r", width);
    }
};
