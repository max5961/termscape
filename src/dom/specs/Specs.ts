import { DefaultProps } from "./DefaultProps.js";
import { DefaultStyles } from "./DefaultStyles.js";
import { Draw } from "./Draw.js";
import type { DomProps, DomStyle, ShellSpec } from "../types.js";

export namespace Specs {
    export namespace Box {
        export type Style = DomStyle.Box;
        export type Props = DomProps.Box;
    }
    export const Box: ShellSpec = {
        DefaultStyle: DefaultStyles.Box,
        DefaultProps: DefaultProps.Box,
        Draw: Draw.Box,
    } as const;

    export namespace Root {
        export type Style = DomStyle.Root;
        export type Props = DomProps.Root;
    }
    export const Root: ShellSpec = {
        DefaultStyle: DefaultStyles.Root,
        DefaultProps: DefaultProps.Root,
        Draw: Draw.Root,
    } as const;

    export namespace Text {
        export type Style = DomStyle.Text;
        export type Props = DomProps.Text;
    }
    export const Text: ShellSpec = {
        DefaultStyle: DefaultStyles.Text,
        DefaultProps: DefaultProps.Text,
        Draw: Draw.Text,
    } as const;

    export namespace Line {
        export type Style = DomStyle.Line;
        export type Props = DomProps.Line;
    }
    export const Line: ShellSpec = {
        DefaultStyle: DefaultStyles.Line,
        DefaultProps: DefaultProps.Line,
        Draw: Draw.Line,
    };
}
