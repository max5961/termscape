import termscape from "../../src/index.js";

/**
 * Example snapshot test
 * */
export default function snapshot() {
    const root = termscape.create.testRoot({
        after: {
            category: "foo.bar",
            name: "baz",
            port: true,
            replay: {
                type: "none",
                nextKey: "j",
                prevKey: "k",
                quitKey: "p",
            },
        },
    });
    const box = termscape.create.box({
        parent: root,
        style: {
            backgroundColor: "red",
            borderStyle: "round",
            height: 10,
            width: 20,
        },
        props: {
            titleTopLeft: { textContent: " example " },
        },
        setup: (self) => {
            self.addKeyListener("a", () => {
                const bg = self.style.backgroundColor;
                self.style.backgroundColor = bg === "red" ? "blue" : "red";
            });
        },
    });

    root.record
        .stdin("a")
        .stdin("a")
        .run(() => ((box.style.width as number) += 5))
        .run(() => ((box.style.width as number) += 5))
        .run(() => ((box.style.width as number) -= 5))
        .end();
}
