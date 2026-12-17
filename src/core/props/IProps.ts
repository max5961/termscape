import type { Title } from "../../Types.js";
import type { RuntimeSetup } from "../runtime/Runtime.js";

export interface ICoreProps {
    id?: string;
}

export interface IRootProps {
    runtime?: RuntimeSetup;
}

export interface ITitleProps {
    titleTopLeft?: Title;
    titleTopCenter?: Title;
    titleTopRight?: Title;
    titleBottomLeft?: Title;
    titleBottomCenter?: Title;
    titleBottomRight?: Title;
}

export interface IProps extends ICoreProps, IRootProps, ITitleProps {}
