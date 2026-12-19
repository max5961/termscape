import type { CoreElement } from "../CoreElement.js";
import type { IProps } from "./IProps.js";

export class Props {
    private host: CoreElement;
    private props: IProps;

    constructor(host: CoreElement, defaultProps: IProps = {}) {
        this.host = host;
        this.props = {};

        for (const key in defaultProps) {
            this.setProp(key as keyof IProps, defaultProps[key as keyof IProps]);
        }
    }

    public getProp<T extends keyof IProps>(prop: T): IProps[T] {
        return this.props[prop];
    }

    public setProp<T extends keyof IProps>(prop: T, value: IProps[T]) {
        if (this.props[prop] === value) return;

        const prev = this.props;
        const next = { ...this.props, [prop]: value };
        this.props = next;
        this.host.onPropsUpdate(next, prev);
    }
}
