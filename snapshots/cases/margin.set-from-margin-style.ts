import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "margin",
        test: "set from margin style",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 40,
                width: 40,
                flexDirection: "column",
            },
            children: [
                termscape.create.box({
                    style: {
                        height: 10,
                        width: 10,
                        borderStyle: "round",
                        margin: 3,
                    },
                }),
                termscape.create.box({
                    style: {
                        height: 5,
                        width: 10,
                        borderStyle: "round",
                    },
                }),
            ],
        });
    },
);
