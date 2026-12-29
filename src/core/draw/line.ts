import type { DrawFn } from "../../Types.js";
import { BorderHash, Boxes } from "./BoxMap.js";

export const line: DrawFn = (core, canvas) => {
    const parent = core.treeNode.parentElement;
    if (!parent) return;

    const pcanvas = parent.canvas!;
    const col = parent.shadow.flexDirection?.includes("row");
    const pen = pcanvas.getPen();

    if (col) {
        pen.moveToGlobal(canvas.corner.x, pcanvas.corner.y);
    } else {
        pen.moveToGlobal(pcanvas.corner.x, canvas.corner.y);
    }

    const border: keyof typeof Boxes = BorderHash[pen.readCharUnderPen()] ?? "single";
    const char = col ? Boxes[border].left : Boxes[border].top;
    const len = col ? pcanvas.visContentRect.height : pcanvas.visContentRect.width;

    if (col) {
        pen.moveToGlobal(canvas.corner.x, pcanvas.visContentRect.corner.y);
    } else {
        pen.moveToGlobal(pcanvas.visContentRect.corner.x, canvas.corner.y);
    }

    pen.draw(char, col ? "d" : "r", len);
};
