import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    { category: "boxes.titles", test: "titles with color" },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 10,
                width: 20,
            },
            props: {
                titleTopLeft: {
                    textContent: "foo",
                },
                titleTopCenter: {
                    textContent: "bar",
                },
                titleTopRight: {
                    textContent: "baz",
                },
            },
        });

        root.queue
            .run(() => {
                box.setProp("titleTopLeft", {
                    ...box.getProp("titleTopLeft")!,
                    color: "red",
                });
            })
            .run(() => {
                box.setProp("titleTopCenter", {
                    ...box.getProp("titleTopCenter")!,
                    color: "green",
                });
            })
            .run(() => {
                box.setProp("titleTopRight", {
                    ...box.getProp("titleTopRight")!,
                    color: "blue",
                });
            });
    },
);
