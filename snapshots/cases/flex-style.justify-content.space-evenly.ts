import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "flex-style.justify-content",
        test: "space-evenly",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 80,
                flexDirection: "row",
                justifyContent: "space-evenly",
            },
            children: ["red", "green", "blue"].map((color) => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        backgroundColor: color,
                        height: 5,
                        width: 10,
                    },
                });
            }),
        });
    },
);
