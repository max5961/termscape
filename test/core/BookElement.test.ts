import termscape, { Termscape } from "../../src/index.js";
import { describe, test, expect, beforeAll, beforeEach } from "vitest";
import { DomElement } from "../../src/public-types.js";

describe("BookElement", () => {
    let book: Termscape.BookElement;
    let a: Termscape.BoxElement;
    let b: Termscape.BoxElement;
    let c: Termscape.BoxElement;
    let d: Termscape.BoxElement;
    let e: Termscape.BoxElement;
    let f: Termscape.BoxElement;

    beforeEach(() => {
        book = termscape.create.book();
        a = termscape.create.box({ setup: (self) => self.setProp("id", "a") });
        b = termscape.create.box({ setup: (self) => self.setProp("id", "b") });
        c = termscape.create.box({ setup: (self) => self.setProp("id", "c") });
        d = termscape.create.box({ setup: (self) => self.setProp("id", "d") });
        e = termscape.create.box({ setup: (self) => self.setProp("id", "e") });
        f = termscape.create.box({ setup: (self) => self.setProp("id", "f") });
    });

    const map = (c: DomElement[]) => c.map((c) => c.getProp("id"));

    test("no children", () => {
        expect(book.children).toEqual([]);
        expect(book.currentPage).toEqual(undefined);
    });

    test("first child becomes current page", () => {
        book.appendChild(a);
        expect(book.currentPage?.getProp("id")).toBe("a");
    });

    test("current page is index based, so insertBefore can refocus", () => {
        book.appendChild(a);
        expect(book.currentPage?.getProp("id")).toBe("a");
        book.insertBefore(b, a);
        expect(book.currentPage?.getProp("id")).toBe("b");
    });

    test("forward and backward", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);

        book.forward();
        expect(book.currentPage?.getProp("id")).toBe("b");
        book.backward();
        expect(book.currentPage?.getProp("id")).toBe("a");
        book.forward(2);
        expect(book.currentPage?.getProp("id")).toBe("c");
    });

    test("forward and backward out of range", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);

        book.backward(Infinity);
        expect(book.currentPage?.getProp("id")).toBe("a");
        book.backward(-Infinity);
        expect(book.currentPage?.getProp("id")).toBe("a");
        book.forward(Infinity);
        expect(book.currentPage?.getProp("id")).toBe("c");
        book.forward(-Infinity);
        expect(book.currentPage?.getProp("id")).toBe("c");
    });

    test("goTo index argument", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);
        book.goTo(2);
        expect(book.currentPage?.getProp("id")).toBe("c");
    });

    test("goTo DomElement argument", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);
        book.goTo(b);
        expect(book.currentPage?.getProp("id")).toBe("b");
    });

    test("removal of elements does not break", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);
        book.forward(Infinity);

        book.removeChild(c);
        expect(book.currentPage?.getProp("id")).toBe("b");
        book.removeChild(b);
        expect(book.currentPage?.getProp("id")).toBe("a");
        book.removeChild(a);
        expect(book.currentPage?.getProp("id")).toBe(undefined);
    });

    test("children getter returns all children, despite only 1 child actually attached", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);

        expect(map(book.children)).toEqual(["a", "b", "c"]);
    });

    test("replaceChildren", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);
        book.replaceChildren([d, undefined, null, e, f]);
        expect(map(book.children)).toEqual(["d", "e", "f"]);
    });

    test("correct child is mounted", () => {
        book.appendChild(a);
        book.appendChild(b);
        book.appendChild(c);
        book.goTo(b);
        expect(book._core.treeNode.children[0]?.props.getProp("id")).toBe("b");
    });
});
