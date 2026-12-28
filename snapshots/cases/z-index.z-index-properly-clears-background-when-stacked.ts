import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create(
    {
        category: "z-index",
        test: "z-index properly clears background when stacked",
    },
    (root) => {
        termscape.create.box({
            parent: root,
            style: {
                height: 5,
                width: 10,
                borderStyle: "round",
            },
            setup(self) {
                self.addKeyListener("a", () => {
                    self.style.zIndex = 2;
                });
            },
        });
        termscape.create.box({
            parent: root,
            style: {
                height: 5,
                width: 10,
                borderStyle: "round",
                position: "absolute",
                zIndex: 1,
                marginLeft: 5,
                marginTop: 2,
            },
        });

        root.queue.stdin("a");
    },
);
