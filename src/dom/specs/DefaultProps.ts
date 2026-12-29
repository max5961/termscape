import type { IProps } from "../../core/props/IProps.js";

export class DefaultProps {
    public static readonly DomElement: IProps = {};

    public static readonly Box: IProps = {
        ...DefaultProps.DomElement,
    };

    public static readonly Root: IProps = {
        ...DefaultProps.DomElement,
    };

    public static readonly Text: IProps = {
        ...DefaultProps.DomElement,
    };

    public static readonly Line: IProps = {
        ...DefaultProps.DomElement,
    };
}
