import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * Example snapshot creation
 * */
export default Snapshot.create(
    { category: "flexbox", test: "flex-direction" },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 40,
                flexDirection: "column",
                alignItems: "flex-end",
            },
            children: Array.from({ length: 3 }).map(() => {
                return termscape.create.box({
                    style: {
                        borderStyle: "round",
                        height: 5,
                        width: 10,
                    },
                });
            }),
        });
    },
);
