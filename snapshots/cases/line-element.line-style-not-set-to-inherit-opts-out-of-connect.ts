import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "line-element",
        test: "line style not set to inherit opts out of connect",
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
                borderStyle: "single",
            },
            children: [
                termscape.create.line({ style: { lineStyle: "single", connect: true } }),
            ],
        });

        root.queue
            .run(() => (box.style.flexDirection = "column"))
            .run(() => (box.style.borderStyle = "round"))
            .run(() => (box.style.flexDirection = "row"));
    },
);
