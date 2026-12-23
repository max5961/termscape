import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * Example snapshot creation
 * */
export default Snapshot.create((setup) => {
    const root = setup({
        category: "boxes",
        name: "borderStyle",
    });

    const box = termscape.create.box({
        parent: root,
        style: {
            borderStyle: "round",
            height: 10,
            width: 20,
            flexDirection: "column",
            alignItems: "flex-end",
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
});
