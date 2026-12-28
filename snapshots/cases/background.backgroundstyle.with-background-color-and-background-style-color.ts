import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "background.backgroundstyle",
        test: "with background color and background style color",
    },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                height: 20,
                width: 40,
                borderStyle: "round",
                backgroundStyle: "crossHatched",
            },
        });

        root.queue
            .run(() => (box.style.backgroundColor = "green"))
            .run(() => (box.style.backgroundStyleColor = "blue"));
    },
);
