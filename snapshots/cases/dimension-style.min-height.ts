import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    { category: "dimension style", test: "min-height" },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                minHeight: 15,
                height: 10,
                width: 20,
            },
        });
    },
);
