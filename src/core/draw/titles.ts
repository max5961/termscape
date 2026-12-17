import type { DrawInstructions } from "./DrawEffect.js";

export const titles: DrawInstructions = function (core, canvas) {
    if (core.props.getProp("titleTopRight")) titleTopRight(core, canvas);
    if (core.props.getProp("titleTopCenter")) titleTopCenter(core, canvas);
    if (core.props.getProp("titleTopLeft")) titleTopLeft(core, canvas);
    if (core.props.getProp("titleBottomLeft")) titleBottomLeft(core, canvas);
    if (core.props.getProp("titleBottomCenter")) titleBottomCenter(core, canvas);
    if (core.props.getProp("titleBottomRight")) titleBottomRight(core, canvas);
};

const titleTopLeft: DrawInstructions = function (core, canvas) {
    const title = core.props.getProp("titleTopLeft")!;
    const maxLen = canvas.ygWidth - 2;

    const pen = canvas.getPen();
    pen.moveTo(1, 0);

    const tc = title.textContent.slice(0, maxLen);
    for (let i = 0; i < tc.length; ++i) {
        pen.setStyle({ color: title.color });
        pen.draw(tc[i], "r", 1);
    }
};

const titleTopCenter: DrawInstructions = function (core, canvas) {
    const title = core.props.getProp("titleTopCenter")!;
    const maxLen = canvas.ygWidth - 2;

    const tc = title.textContent.slice(0, maxLen);
    const start = Math.floor(canvas.ygWidth / 2) - Math.floor(tc.length / 2);
    const pen = canvas.getPen();
    pen.moveTo(start, 0);

    for (let i = 0; i < tc.length; ++i) {
        pen.setStyle({ color: title.color });
        pen.draw(tc[i], "r", 1);
    }
};

const titleTopRight: DrawInstructions = function (core, canvas) {
    const title = core.props.getProp("titleTopRight")!;
    const maxLen = canvas.ygWidth - 2;

    const pen = canvas.getPen();
    pen.moveTo(canvas.ygWidth - 2, 0);

    const tc = title.textContent.slice(0, maxLen);
    for (let i = tc.length - 1; i >= 0; --i) {
        pen.setStyle({ color: title.color });
        pen.draw(tc[i], "l", 1);
    }
};

const titleBottomLeft: DrawInstructions = function (_core, _canvas) {
    //
};

const titleBottomCenter: DrawInstructions = function (_core, _canvas) {
    //
};

const titleBottomRight: DrawInstructions = function (_core, _canvas) {
    //
};
