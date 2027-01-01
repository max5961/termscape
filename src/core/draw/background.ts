import type { DrawFn } from "../../Types.js";
import { BackgroundCharacter } from "./BoxMap.js";

export const background: DrawFn = (core, canvas, isLowestLayer) => {
    if (
        !isLowestLayer ||
        core.shadow.clearBackground ||
        core.shadow.position === "absolute"
    ) {
        clearBackground(core, canvas);
    }

    if (!core.shadow.backgroundColor && !core.shadow.backgroundStyle) {
        return;
    }

    const pen = canvas.getPen();
    const height = canvas.ygHeight;
    const width = canvas.ygWidth;
    const char = BackgroundCharacter(core.shadow.backgroundStyle);

    pen.setStyle({
        backgroundColor: core.shadow.backgroundColor,
        color: core.shadow.backgroundStyleColor,
    });

    for (let y = 0; y < height; ++y) {
        pen.moveTo(0, y);
        pen.draw(char, "r", width);
    }
};

export const clearBackground: DrawFn = (_core, canvas) => {
    const pen = canvas.getPen();
    for (let y = 0; y < canvas.ygHeight; ++y) {
        pen.moveTo(0, y);
        pen.draw(" ", "r", canvas.ygWidth);
    }
};
