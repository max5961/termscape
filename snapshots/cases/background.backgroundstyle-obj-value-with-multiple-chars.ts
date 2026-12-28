import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * Multiple chars as a value should be pruned to just the first character
 * */
export default Snapshot.create(
    {
        category: "background",
        test: "backgroundstyle obj value with multiple chars",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                height: 20,
                width: 40,
                borderStyle: "round",
                backgroundStyle: { char: "abc" },
            },
        });
    },
);
