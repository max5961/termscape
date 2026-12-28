import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * NOTE: `undefined` and `false` are equivalent.  Borders are only dimmed if
 * explicitly set to `true`
 * */
export default Snapshot.create(
    { category: "boxes.borders", test: "dim-color top bottom left right" },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 10,
                width: 20,
                borderColor: "#ff0000",
            },
        });

        root.queue
            // set
            .run(() => (box.style.borderTopDimColor = true))
            .run(() => (box.style.borderRightDimColor = true))
            .run(() => (box.style.borderBottomDimColor = true))
            .run(() => (box.style.borderLeftDimColor = true))

            // unset
            .run(() => (box.style.borderTopDimColor = undefined))
            .run(() => (box.style.borderRightDimColor = undefined))
            .run(() => (box.style.borderBottomDimColor = false))
            .run(() => (box.style.borderLeftDimColor = false));
    },
);
