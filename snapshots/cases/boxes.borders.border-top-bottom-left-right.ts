import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * NOTE: `undefined` and `true` are equivalent.  Borders are always drawn unless
 * explicitly set to `false`
 * */
export default Snapshot.create(
    { category: "boxes.borders", test: "border top bottom left right" },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 10,
                width: 20,
            },
        });

        root.queue
            // unset
            .run(() => (box.style.borderTop = false))
            .run(() => (box.style.borderRight = false))
            .run(() => (box.style.borderBottom = false))
            .run(() => (box.style.borderLeft = false))

            // set
            .run(() => (box.style.borderTop = undefined))
            .run(() => (box.style.borderRight = true))
            .run(() => (box.style.borderBottom = undefined))
            .run(() => (box.style.borderLeft = true));
    },
);
