import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "boxes.background",
        test: "absolutely positioned boxes clear background to allow for overlay",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 42,
            },
            children: [2, 1, 0].map((n) => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        backgroundColor: n ? "red" : undefined,
                        height: 7,
                        width: 14,
                        position: !n ? "absolute" : undefined,
                        marginTop: !n ? 2 : 0,
                        marginLeft: !n ? 7 : 0,
                    },
                });
            }),
        });
    },
);
