import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    { category: "dimension style", test: "height and width as percentage values" },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 10,
                width: 20,
            },
            children: [
                termscape.create.box({
                    style: {
                        borderStyle: "round",
                        height: "75",
                        width: "75",
                    },
                }),
            ],
        });
    },
);
