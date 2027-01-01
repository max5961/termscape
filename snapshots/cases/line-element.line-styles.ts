import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "line-element",
        test: "line-styles",
    },
    (root) => {
        const line = termscape.create.line({ style: { lineStyle: "single" } });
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
            props: {
                titleTopLeft: { textContent: "single" },
            },
            children: [line],
        });

        root.queue
            .run(() => (box.style.flexDirection = "column"))
            .run(() => {
                box.setProp("titleTopLeft", { textContent: "double" });
                line.style.lineStyle = "double";
            })

            .run(() => (box.style.flexDirection = "row"))
            .run(() => {
                box.setProp("titleTopLeft", { textContent: "doubleX" });
                line.style.lineStyle = "doubleX";
            })

            .run(() => (box.style.flexDirection = "column"))
            .run(() => {
                box.setProp("titleTopLeft", { textContent: "doubleY" });
                line.style.lineStyle = "doubleY";
            })

            .run(() => (box.style.flexDirection = "row"))
            .run(() => {
                box.setProp("titleTopLeft", { textContent: "bold" });
                line.style.lineStyle = "bold";
            })

            .run(() => (box.style.flexDirection = "column"))
            .run(() => {
                box.setProp("titleTopLeft", { textContent: "block" });
                line.style.lineStyle = "block";
            })

            .run(() => (box.style.flexDirection = "row"))
            .run(() => {
                box.setProp("titleTopLeft", { textContent: "classic" });
                line.style.lineStyle = "classic";
            })
            .run(() => (box.style.flexDirection = "column"));
    },
);
