import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "background",
        test: "backgroundStyle",
    },
    (root) => {
        const box = termscape.create.box({
            parent: root,
            style: {
                height: 20,
                width: 40,
                borderStyle: "round",
            },
        });

        root.queue
            .run(() => (box.style.backgroundStyle = "dotted"))
            .run(() => (box.style.backgroundStyle = "dashed"))
            .run(() => (box.style.backgroundStyle = "backDashed"))
            .run(() => (box.style.backgroundStyle = "crossHatched"))
            .run(() => (box.style.backgroundStyle = "cross"))
            .run(() => (box.style.backgroundStyle = "crossBold"))
            .run(() => (box.style.backgroundStyle = "horizontal"))
            .run(() => (box.style.backgroundStyle = "horizontalBold"))
            .run(() => (box.style.backgroundStyle = "vertical"))
            .run(() => (box.style.backgroundStyle = "verticalBold"))
            .run(() => (box.style.backgroundStyle = "verticalDashed"))
            .run(() => (box.style.backgroundStyle = "squares"))
            .run(() => (box.style.backgroundStyle = "circles"))
            .run(() => (box.style.backgroundStyle = "verticalDashedBold"))
            .run(() => (box.style.backgroundStyle = "light"))
            .run(() => (box.style.backgroundStyle = "medium"))
            .run(() => (box.style.backgroundStyle = "heavy"))
            .run(() => (box.style.backgroundStyle = { char: "a" }));
    },
);
