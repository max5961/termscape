import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create((setup) => {
    const root = setup({
        category: "boxes.borders",
        name: "color",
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
        .run(() => (box.style.borderColor = "red"))
        .run(() => (box.style.borderColor = "blue"))
        .run(() => (box.style.borderColor = "yellow"))
        .run(() => (box.style.borderColor = "cyan"))
        .run(() => (box.style.borderColor = "green"))
        .run(() => (box.style.borderColor = "grey"))
        .run(() => (box.style.borderColor = "black"))
        .run(() => (box.style.borderColor = "white"))
        .run(() => (box.style.borderColor = "magenta"))
        .run(() => (box.style.borderColor = "#224400"))
        .run(() => (box.style.borderColor = "rgb(204 68 0)"));
});
