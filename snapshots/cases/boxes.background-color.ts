import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    { category: "boxes", test: "background-color" },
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
            .run(() => (box.style.backgroundColor = "red"))
            .run(() => (box.style.backgroundColor = "blue"))
            .run(() => (box.style.backgroundColor = "yellow"))
            .run(() => (box.style.backgroundColor = "cyan"))
            .run(() => (box.style.backgroundColor = "green"))
            .run(() => (box.style.backgroundColor = "grey"))
            .run(() => (box.style.backgroundColor = "black"))
            .run(() => (box.style.backgroundColor = "white"))
            .run(() => (box.style.backgroundColor = "magenta"))
            .run(() => (box.style.backgroundColor = "#224400"))
            .run(() => (box.style.backgroundColor = "rgb(204 68 0)"));
    },
);
