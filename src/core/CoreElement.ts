import { Yg } from "../Constants.js";
import type { DrawFn, ThisifyFirstParam, YogaNode } from "../Types.js";
import type { DomElement } from "../dom/DomElement.js";
import type { ShellSpec } from "../dom/types.js";
import { RootEmulator } from "./RootEmulator.js";
import { TreeNode } from "./tree/TreeNode.js";
import type { Canvas } from "./canvas/Canvas.js";
import type { IProps } from "./props/IProps.js";
import { Props } from "./props/Props.js";
import { ShadowStyle } from "./style/ShadowStyle.js";
import { VirtualStyle } from "./style/VirtualStyle.js";

export class CoreElement {
    public readonly shell: DomElement;
    public readonly root: RootEmulator;
    public readonly yogaNode: YogaNode;
    public readonly treeNode: TreeNode;
    public readonly shadow: ShadowStyle;
    public readonly virtual: VirtualStyle;
    public readonly props: Props;
    public canvas: Canvas | undefined;
    public draw: ThisifyFirstParam<DrawFn>;

    constructor(shell: DomElement, spec: ShellSpec) {
        this.shell = shell;
        this.yogaNode = Yg.Node.create();
        this.root = new RootEmulator(this);
        this.treeNode = new TreeNode(this);
        this.shadow = new ShadowStyle(this);
        this.virtual = new VirtualStyle(spec.DefaultStyle, this.shadow);
        this.props = new Props(this, spec.DefaultProps);
        this.draw = (canvas: Canvas, isLowestLayer?: boolean) => {
            spec.Draw(this, canvas, isLowestLayer);
        };
    }

    public onPropsUpdate(next: IProps, prev: IProps) {
        this.onDerivedPropsUpdate(prev, next);

        // derived classes should be handling this, but for now...
        this.root.scheduleRender(1);
    }

    /**
     * this is a noop that is meant to be overridden when it is needed by a class
     * */
    protected onDerivedPropsUpdate(_prev: IProps, _next: IProps) {}
}
