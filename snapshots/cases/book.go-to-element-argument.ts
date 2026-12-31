import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    { category: "book", test: "go to element argument" },
    (root) => {
        const book = termscape.create.book({
            parent: root,
            style: {
                height: 20,
                width: 40,
                borderStyle: "round",
            },
            children: Array.from({ length: 3 }).map((_, i) => {
                return termscape.create.box({
                    style: {
                        height: "100",
                        width: "100",
                    },
                    children: Array.from({ length: i + 1 }).map(() => {
                        return termscape.create.box({
                            style: {
                                height: 5,
                                width: 5,
                                borderStyle: "round",
                            },
                        });
                    }),
                });
            }),
        });

        root.queue.run(() => book.goTo(book.children[2]));
        root.queue.run(() => book.goTo(book.children[1]));
        root.queue.run(() => book.goTo(book.children[0]));
    },
);
