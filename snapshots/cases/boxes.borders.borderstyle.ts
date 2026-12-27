import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    { category: "boxes.borders", test: "borderstyle" },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 10,
                width: 20,
            },
        });

        root.queue
            .run(() => (box.style.borderStyle = "single"))
            .run(() => (box.style.borderStyle = "bold"))
            .run(() => (box.style.borderStyle = "block"))
            .run(() => (box.style.borderStyle = "double"))
            .run(() => (box.style.borderStyle = "doubleX"))
            .run(() => (box.style.borderStyle = "doubleY"))
            .run(() => (box.style.borderStyle = "classic1"))
            .run(() => (box.style.borderStyle = "classic2"));
    },
);
