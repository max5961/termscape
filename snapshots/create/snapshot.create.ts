import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "position",
        test: "absolute",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 42,
                flexDirection: "row",
            },
            children: ["red", "green", "blue"].map((color) => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        backgroundColor: color === "blue" ? undefined : color,
                        height: 5,
                        width: 10,
                        position: color === "blue" ? "absolute" : undefined,
                        marginTop: color === "blue" ? 2 : 0,
                        marginLeft: color === "blue" ? 4 : 0,
                    },
                });
            }),
        });
    },
);
