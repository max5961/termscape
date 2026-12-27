import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * This is a yoga bug.  minWidth is only working properly when flexDirection is
 * unset (which isn't allowed in termscape since it defaults to row) or set to
 * column.  Assuming the same applies to minHeight percent and column flexDirection
 * */
export default Snapshot.create(
    {
        category: "dimension style",
        test: "min height and min width as percentage values",
    },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 40,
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
