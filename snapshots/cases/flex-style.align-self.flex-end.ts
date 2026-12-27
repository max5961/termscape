import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * NOTE: boxes default to a flexShrink of 1
 * */
export default Snapshot.create(
    {
        category: "flex-style.align-self",
        test: "flex-end",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 40,
                flexDirection: "row",
                alignItems: "flex-start",
            },
            children: ["red", "green", "blue"].map((color) => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        backgroundColor: color,
                        height: 5,
                        width: 10,
                        alignSelf: color === "red" ? "flex-end" : undefined,
                    },
                });
            }),
        });
    },
);
