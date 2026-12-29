import type { DrawFn } from "../../Types.js";

export const line: DrawFn = (core, canvas) => {
    const parent = core.treeNode.parentElement;
    if (!parent) return;

    const pcanvas = parent.canvas!;
    const flexRow = parent.shadow.flexDirection?.includes("row");
    const char = flexRow ? "│" : "─";
    const len = flexRow ? pcanvas.visContentRect.height : pcanvas.visContentRect.width;

    const pen = pcanvas.getPen();
    if (flexRow) {
        pen.moveToGlobal(canvas.corner.x, pcanvas.visContentRect.corner.y);
    } else {
        pen.moveToGlobal(pcanvas.visContentRect.corner.x, canvas.corner.y);
    }

    pen.draw(char, flexRow ? "d" : "r", len);
};
