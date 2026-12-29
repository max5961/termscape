import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * NOTE: `undefined` and `false` are equivalent.  Borders are only dimmed if
 * explicitly set to `true`
 * */
export default Snapshot.create(
    { category: "line-element", test: "changes direction with parent flex value" },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                borderStyle: "round",
                height: 20,
                width: 40,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
            },
            children: [termscape.create.line()],
        });

        root.queue.run(() => (box.style.flexDirection = "column"));
    },
);
