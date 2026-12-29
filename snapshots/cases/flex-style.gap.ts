import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

/**
 * NOTE: `undefined` and `false` are equivalent.  Borders are only dimmed if
 * explicitly set to `true`
 * */
export default Snapshot.create({ category: "flex-style", test: "gap" }, (root) => {
    const box = termscape.create.box({
        parent: root,
        style: {
            borderStyle: "round",
            width: 62,
            flexWrap: "wrap",
        },
        children: Array.from({ length: 12 }).map(() => {
            return termscape.create.box({
                style: {
                    borderStyle: "round",
                    height: 5,
                    width: 10,
                },
            });
        }),
    });

    root.queue
        .run(() => (box.style.gap = 2))
        .run(() => (box.style.rowGap = 0))
        .run(() => (box.style.columnGap = 0))
        .run(() => (box.style.rowGap = 1))
        .run(() => (box.style.columnGap = 1))
        .run(() => (box.style.columnGap = undefined))
        .run(() => (box.style.rowGap = undefined))

        // this is not setting everything back to 0
        .run(() => (box.style.gap = undefined));
});
