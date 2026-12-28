import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "padding",
        test: "padding set from padding style",
    },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 30,
                width: 40,
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignContent: "space-between",
            },
            children: Array.from({ length: 4 }).map(() => {
                return termscape.create.box({
                    style: {
                        height: 5,
                        width: 15,
                        borderStyle: "round",
                    },
                });
            }),
        });

        root.queue.run(() => (box.style.padding = 3));
        root.queue.run(() => (box.style.padding = undefined));
    },
);
