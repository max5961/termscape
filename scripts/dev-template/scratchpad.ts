import termscape from "../src/index.js";

/**
 * Example app.
 * - Toggle box backgroundColor with 't'
 * - Toggle box borderStyle with Ctrl + t
 * */
export function scratchpad() {
    const root = termscape.create.root({ exitOnCtrlC: true });
    termscape.create.box({
        parent: root,
        style: {
            height: 10,
            width: 20,
            borderStyle: "round",
            backgroundColor: "red",
        },
        setup: (self) => {
            self.addKeyListener("t", () => {
                self.style.backgroundColor =
                    self.style.backgroundColor === "red" ? "blue" : "red";
            });
            self.addKeyListener(termscape.key.ctrl.input("t"), () => {
                self.style.borderStyle =
                    self.style.borderStyle === "round" ? "double" : "round";
            });
        },
    });
}
