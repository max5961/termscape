import type { DrawFn } from "../../Types.js";
import { createBox, type BorderMap, Boxes } from "./BoxMap.js";

export const borders: DrawFn = (core, canvas) => {
    if (!core.shadow.borderStyle) return;

    const width = core.shadow.computedWidth;
    const height = core.shadow.computedHeight;

    const map = getBorder(core.shadow.borderStyle!);

    const pen = canvas.getPen();

    if (core.shadow.borderTop !== false) {
        pen.setStyle({
            color: core.shadow.borderTopColor,
            dimColor: core.shadow.borderTopDimColor,
        })
            .draw(map.topLeft, "r", 1)
            .draw(map.top, "r", width - 2)
            .draw(map.topRight, "d", 1);
    }

    if (core.shadow.borderRight !== false) {
        pen.moveToCorner("tr");
        pen.move("d", 1);
        pen.setStyle({
            color: core.shadow.borderRightColor,
            dimColor: core.shadow.borderRightDimColor,
        }).draw(map.right, "d", height - 2);
    }

    if (core.shadow.borderBottom !== false) {
        pen.moveToCorner("br");
        pen.setStyle({
            color: core.shadow.borderBottomColor,
            dimColor: core.shadow.borderBottomDimColor,
        })
            .draw(map.bottomRight, "l", 1)
            .draw(map.bottom, "l", width - 2)
            .draw(map.bottomLeft, "u", 1);
    }

    if (core.shadow.borderLeft !== false) {
        pen.moveToCorner("bl");
        pen.move("u", 1);
        pen.setStyle({
            color: core.shadow.borderLeftColor,
            dimColor: core.shadow.borderLeftDimColor,
        }).draw(map.left, "u", height - 2);
    }
};

function getBorder(key: keyof typeof Boxes | BorderMap) {
    if (Array.isArray(key)) {
        return createBox(key);
    }
    return Boxes[key];
}
