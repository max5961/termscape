import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "background.backgroundstyle",
        test: "backgroundstylecolor",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                height: 20,
                width: 40,
                borderStyle: "round",
                backgroundStyle: "crossHatched",
                backgroundStyleColor: "green",
            },
        });
    },
);
