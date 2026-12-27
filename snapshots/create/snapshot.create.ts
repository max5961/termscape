import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * This is a yoga bug.
 *
 * minWidth as a percent is not being calculated as a percentage of its parent
 * dimension and is instead a percentage of stdout width.  When flexDirection
 * is unset or set to column, the bug disappears.  Assuming this also occurs with
 * flexDirection column and minHeight.
 *
 * NOTE: in termscape setting flexDirection to undefined falls back to the default
 * of row, so you can't 'unset' flexDirection like you can in Yoga
 * */
export default Snapshot.skip.create(
    {
        category: "dimension style",
        test: "min height and min width as percentage values",
    },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 10,
                width: 20,
            },
        });

        const child = termscape.create.box({
            style: {
                borderStyle: "round",
                minHeight: "75",
                minWidth: "75",
                height: 5,
                width: 10,
            },
        });

        box.appendChild(child);
    },
);
