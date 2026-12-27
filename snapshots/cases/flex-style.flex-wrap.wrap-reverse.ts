import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * NOTE: boxes default to a flexShrink of 1
 * */
export default Snapshot.create(
    {
        category: "flex-style.flex-wrap",
        test: "wrap-reverse",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 40,
                flexDirection: "row",
                flexWrap: "wrap-reverse",
            },
            children: ["red", "green", "blue"].map((color) => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        backgroundColor: color,
                        height: 5,
                        width: 15,
                        flexShrink: 0,
                    },
                });
            }),
        });
    },
);
