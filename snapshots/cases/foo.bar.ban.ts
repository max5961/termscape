import termscape from "../../src/index.js";

/**
 * Example snapshot test
 * */
export default function snapshot() {
    const root = termscape.create.testRoot({
        after: {
            category: "foo.bar",
            name: "ban",
            port: true,
            replay: {
                type: "interactive",
                nextKey: "j",
                prevKey: "k",
                quitKey: "p",
            },
        },
    });
    termscape.create.box({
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

    root.record.stdin("a").stdin("a").end();
}
