import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "line-element",
        test: "line-style-object",
    },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                height: 20,
                width: 40,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                padding: 3,
            },
            children: [
                termscape.create.line({ style: { lineStyle: { row: "-", col: "|" } } }),
            ],
        });

        root.queue
            .run(() => (box.style.flexDirection = "column"))
            .run(() => (box.style.borderStyle = "round"))
            .run(() => (box.style.flexDirection = "row"));
    },
);
