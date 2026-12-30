import type { DrawFn } from "../../Types.js";
import type { Canvas } from "../canvas/Canvas.js";
import type { Pen } from "../canvas/Pen.js";
import type { CoreElement } from "../CoreElement.js";
import type { BorderStyle } from "../style/types.js";
import { borderCharSet, Boxes, Connectors } from "./BoxMap.js";

export const line: DrawFn = (core, canvas) => {
    const parent = core.treeNode.parentElement;
    if (!parent) return;

    const nearest = detectNearestParentWithBorderStyle(parent);
    const border: BorderStyle =
        typeof nearest?.shadow.borderStyle === "string"
            ? nearest.shadow.borderStyle
            : "single";

    if (parent.shadow.flexDirection === "row") {
        drawColumn(border, canvas, parent);
    } else {
        drawRow(border, canvas, parent);
    }
};

const drawColumn = (border: BorderStyle, canvas: Canvas, parent: CoreElement) => {
    const pcanvas = parent.canvas!;
    const pen = pcanvas.getPen();
    const len = pcanvas.ygHeight;

    pen.moveToGlobal(canvas.corner.x, pcanvas.corner.y);
    const char = Boxes[border].left;
    for (let i = 0; i < len; ++i) {
        pen.draw(char, "d", 1);
    }

    pen.moveToGlobal(canvas.corner.x, pcanvas.corner.y);
    handleEdge(pen, border, "tb");
    pen.moveToGlobal(canvas.corner.x, pcanvas.corner.y - 1);
    handleEdge(pen, border, "tb");
    pen.moveToGlobal(canvas.corner.x, pcanvas.corner.y + pcanvas.ygHeight - 1);
    handleEdge(pen, border, "tb");
    pen.moveToGlobal(canvas.corner.x, pcanvas.corner.y + pcanvas.ygHeight);
    handleEdge(pen, border, "tb");

    // if (!nearest) return;
    // pen.moveToGlobal(canvas.corner.x, nearest.canvas!.corner.y);
    // handleEdge(pen, border, "tb");
    // pen.moveToGlobal(
    //     canvas.corner.x,
    //     nearest.canvas!.corner.y + nearest.canvas!.ygHeight - 1,
    // );
    // handleEdge(pen, border, "tb");
};

const drawRow = (border: BorderStyle, canvas: Canvas, parent: CoreElement) => {
    const pcanvas = parent.canvas!;
    const pen = pcanvas.getPen();
    const len = pcanvas.ygWidth;

    pen.moveToGlobal(pcanvas.corner.x, canvas.corner.y);
    const char = Boxes[border].top;
    for (let i = 0; i < len; ++i) {
        pen.draw(char, "r", 1);
    }

    pen.moveToGlobal(pcanvas.corner.x, canvas.corner.y);
    handleEdge(pen, border, "lr");
    pen.moveToGlobal(pcanvas.corner.x - 1, canvas.corner.y);
    handleEdge(pen, border, "lr");
    pen.moveToGlobal(pcanvas.corner.x + pcanvas.ygWidth - 1, canvas.corner.y);
    handleEdge(pen, border, "lr");
    pen.moveToGlobal(pcanvas.corner.x + pcanvas.ygWidth, canvas.corner.y);
    handleEdge(pen, border, "lr");
};

/** [up, down, left, right] */
function adjBorders(pen: Pen) {
    return [
        borderCharSet.has(pen.peekUp()),
        borderCharSet.has(pen.peekDown()),
        borderCharSet.has(pen.peekLeft()),
        borderCharSet.has(pen.peekRight()),
    ];
}

function handleEdge(pen: Pen, border: BorderStyle, d: "lr" | "tb") {
    const [up, down, left, right] = adjBorders(pen);

    if (up && down && left && right) {
        const char =
            d === "lr" ? Connectors[border].lrConnect : Connectors[border].tbConnect;
        return pen.draw(char, "d", 1);
    }

    if (down && up && right) {
        return pen.draw(Connectors[border].left, "r", 1);
    }
    if (down && up && left) {
        return pen.draw(Connectors[border].right, "r", 1);
    }
    if (left && right && down) {
        return pen.draw(Connectors[border].top, "r", 1);
    }
    if (left && right && up) {
        return pen.draw(Connectors[border].bottom, "r", 1);
    }
}

function detectNearestParentWithBorderStyle(parent: CoreElement) {
    let p: CoreElement | undefined = parent;
    while (p && !p.shadow.borderStyle) {
        p = p.treeNode.parentElement;
    }
    return p;
}
