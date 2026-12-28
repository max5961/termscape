import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "flex-style.align-content",
        test: "space-between",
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
                alignContent: "space-between",
            },
            children: ["red", "green", "blue"].map((color) => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        backgroundColor: color,
                        height: 5,
                        width: 15,
                    },
                });
            }),
        });
    },
);
