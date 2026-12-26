import termscape from "../../src/index.js";
import { Snapshot } from "../../src/testing/index.js";

export default Snapshot.create({ category: "foo", test: "bar" }, (root) => {
    termscape.create.box({
        parent: root,
        style: {
            borderStyle: "round",
            height: 10,
            width: 20,
        },
    });
});
