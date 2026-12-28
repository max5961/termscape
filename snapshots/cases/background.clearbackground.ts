import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "background",
        test: "clearbackground",
    },
    (root) => {
        // drawn first
        termscape.create.box({
            parent: root,
            style: {
                height: 5,
                width: 10,
                borderStyle: "round",
                position: "absolute",
                marginLeft: 5,
                marginTop: 2,
            },
        });
        // drawn second
        const b = termscape.create.box({
            parent: root,
            style: {
                height: 5,
                width: 10,
                borderStyle: "round",
            },
        });

        root.queue.run(() => (b.style.clearBackground = true));
    },
);
