import { Yg } from "../../Constants.js";
import { SubCanvas } from "../canvas/SubCanvas.js";
import type { Canvas } from "../canvas/Canvas.js";
import type { RootCanvas } from "../canvas/RootCanvas.js";
import type { Grid } from "../canvas/types.js";
import type { CoreRootElement } from "../CoreRootElement.js";
import { StateChange } from "../renderer/RenderStateChange.js";
import { DrawOrder } from "./DrawOrder.js";

export class Compositor {
    private readonly root: CoreRootElement;
    private readonly canvas: RootCanvas;
    private readonly drawOrder: DrawOrder;
    private hasComposed: boolean;

    constructor(root: CoreRootElement) {
        this.root = root;
        this.canvas = root.canvas;
        this.drawOrder = new DrawOrder();
        this.hasComposed = false;
    }

    public compose(bitmask: StateChange): Readonly<Grid> {
        bitmask = this.stripRendererSpecificFlags(bitmask);
        bitmask = this.resolveLayoutChangeFlag(bitmask);

        if (this.styleChange(bitmask)) {
            return this.redrawFrame();
        }

        return this.recomposeFrame();
    }

    public getDomRects() {
        //
    }

    private calculateYogaLayout() {
        const width = this.root.stdout.columns;
        const height = undefined;
        const direction = Yg.DIRECTION_LTR;
        this.root.yogaNode.calculateLayout(width, height, direction);
    }

    private build(canvas: Canvas = this.canvas, relZIndex = 0) {
        const core = canvas.core;
        if (core.shadow.display === "none") return;

        const zIndex = relZIndex + core.shadow.zIndex;
        if (canvas.canDraw()) {
            this.drawOrder.add(zIndex, core);
        }

        for (let i = 0; i < core.treeNode.children.length; ++i) {
            const child = core.treeNode.children[i];
            if (!child.canvas) {
                child.canvas = new SubCanvas(this.canvas, child, canvas);
            } else if (child.canvas instanceof SubCanvas) {
                child.canvas.constrainToLayout(canvas);
            }

            this.build(child.canvas, zIndex);
        }
    }

    private redrawFrame() {
        this.canvas.clearGrid();
        return this.createFrame();
    }

    private recomposeFrame() {
        this.calculateYogaLayout();
        this.drawOrder.reset();
        this.canvas.resetGrid();
        this.build();
        return this.createFrame();
    }

    private createFrame() {
        const ops = this.drawOrder.ops;
        ops.forEach((op) => op());
        this.canvas.removeTrailingWhitespace();
        return this.canvas.cloneGrid();
    }

    /**
     * Removes Resize and Screen flags so that the we can rely on strict equality
     * checking the flags.  For example, a style change should only be composited
     * as a style change if no other flags are present.
     * */
    private stripRendererSpecificFlags(bitmask: number) {
        bitmask &= ~StateChange.Resize;
        bitmask &= ~StateChange.Screen;
        return bitmask;
    }

    private resolveLayoutChangeFlag(bitmask: number) {
        if (!this.hasComposed) {
            this.hasComposed = true;
            bitmask |= StateChange.Layout;
        }
        return bitmask;
    }

    private styleChange(bitmask: number) {
        return !bitmask || bitmask === StateChange.Style;
    }

    private scrollChange(bitmask: number) {
        return (
            bitmask === StateChange.Scroll ||
            bitmask === (StateChange.Scroll | StateChange.Style)
        );
    }

    private zIndexChange(bitmask: number) {
        return (
            bitmask === StateChange.ZIndex ||
            bitmask === (StateChange.ZIndex | StateChange.Style)
        );
    }
}
