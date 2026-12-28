import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "flex-style.align-content",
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
                // note - alignContent has no effect when flexWrap is set to "nowrap"
                flexWrap: "wrap",
                alignItems: "flex-start",
                alignContent: "flex-end",
            },
            children: ["red", "green", "blue"].map((color) => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        backgroundColor: color,
                        height: color === "red" ? 5 : 10,
                        width: 10,
                    },
                });
            }),
        });
    },
);
