import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * NOTE: `undefined` and `false` are equivalent.  Borders are only dimmed if
 * explicitly set to `true`
 * */
export default Snapshot.create(
    { category: "line-element", test: "changes style with parent borderstyle value" },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                height: 20,
                width: 40,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
            },
            children: [termscape.create.line()],
        });

        root.queue
            .run(() => (box.style.flexDirection = "column"))

            .run(() => (box.style.borderStyle = "round"))
            .run(() => (box.style.flexDirection = "row"))

            .run(() => (box.style.borderStyle = "single"))
            .run(() => (box.style.flexDirection = "column"))

            .run(() => (box.style.borderStyle = "double"))
            .run(() => (box.style.flexDirection = "row"))

            .run(() => (box.style.borderStyle = "doubleX"))
            .run(() => (box.style.flexDirection = "column"))

            .run(() => (box.style.borderStyle = "doubleY"))
            .run(() => (box.style.flexDirection = "row"))

            .run(() => (box.style.borderStyle = "bold"))
            .run(() => (box.style.flexDirection = "column"))

            .run(() => (box.style.borderStyle = "classic1"))
            .run(() => (box.style.flexDirection = "row"))

            .run(() => (box.style.borderStyle = "classic2"))
            .run(() => (box.style.flexDirection = "column"))

            .run(() => (box.style.borderStyle = "block"))
            .run(() => (box.style.flexDirection = "row"));
    },
);
