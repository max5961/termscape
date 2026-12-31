import { describe, test, expect, beforeAll, beforeEach } from "vitest";
import termscape, { Termscape } from "../../src/index.js";
import { CoreElement } from "../../src/core/CoreElement.js";
import { DomElement } from "../../src/dom/DomElement";
import { Specs } from "../../src/dom/specs/Specs.js";
import { CoreRootElement } from "../../src/core/CoreRootElement.js";
import { CoreTreeNode } from "../../src/core/tree/CoreTreeNode.js";

describe("TreeNode", () => {
    const shell = undefined as unknown as DomElement;
    let root: CoreRootElement;
    let a: CoreElement,
        b: CoreElement,
        c: CoreElement,
        d: CoreElement,
        e: CoreElement,
        f: CoreElement;

    beforeAll(() => {
        root = new CoreRootElement(shell, Specs.Root, { startOnCreate: false });
        a = new CoreElement(shell, Specs.Box);
        b = new CoreElement(shell, Specs.Box);
        c = new CoreElement(shell, Specs.Box);
        d = new CoreElement(shell, Specs.Box);
        e = new CoreElement(shell, Specs.Box);
        f = new CoreElement(shell, Specs.Box);
        root.props.setProp("id", "root");
        a.props.setProp("id", "a");
        b.props.setProp("id", "b");
        c.props.setProp("id", "c");
        d.props.setProp("id", "d");
        e.props.setProp("id", "e");
        f.props.setProp("id", "f");
    });

    const mapResult = (c: readonly CoreElement[]) => c.map((c) => c.props.getProp("id"));

    describe("CoreTreeNode", () => {
        test("CoreTreeNode.insert without index (appends)", () => {
            const tree = new CoreTreeNode();
            tree.insert(a);
            tree.insert(b);
            tree.insert(c);
            expect(mapResult(tree.children)).toEqual(["a", "b", "c"]);
        });

        test("CoreTreeNode.insert at index 0", () => {
            const tree = new CoreTreeNode();
            tree.insert(a);
            tree.insert(b);
            tree.insert(c, 0);
            expect(mapResult(tree.children)).toEqual(["c", "a", "b"]);
        });

        test("CoreTreeNode.insert already appended child at index 0", () => {
            const tree = new CoreTreeNode();
            tree.insert(a);
            tree.insert(b);
            tree.insert(c);
            tree.insert(b, 0, true);
            expect(mapResult(tree.children)).toEqual(["b", "a", "c"]);
        });

        test("CoreTreeNode.remove at index 0", () => {
            const tree = new CoreTreeNode();
            tree.insert(a);
            tree.insert(b);
            tree.insert(c);
            tree.remove(a);
            expect(mapResult(tree.children)).toEqual(["b", "c"]);
        });

        test("CoreTreeNode.remove at middle and last index", () => {
            const tree = new CoreTreeNode();
            tree.insert(a);
            tree.insert(b);
            tree.insert(c);
            tree.remove(b);
            expect(mapResult(tree.children)).toEqual(["a", "c"]);
            tree.remove(c);
            expect(mapResult(tree.children)).toEqual(["a"]);
        });
    });

    test("parentElement", () => {
        expect(root.treeNode.parentElement?.props.getProp("id")).toBe(undefined);
        expect(a.treeNode.parentElement?.props.getProp("id")).toBe(undefined);
        expect(b.treeNode.parentElement?.props.getProp("id")).toBe(undefined);
        expect(c.treeNode.parentElement?.props.getProp("id")).toBe(undefined);
        root.treeNode.insert(a);
        root.treeNode.insert(b);
        root.treeNode.insert(c);
        expect(a.treeNode.parentElement?.props.getProp("id")).toBe("root");
        expect(b.treeNode.parentElement?.props.getProp("id")).toBe("root");
        expect(c.treeNode.parentElement?.props.getProp("id")).toBe("root");
        root.treeNode.remove(a);
        root.treeNode.remove(b);
        root.treeNode.remove(c);
        expect(a.treeNode.parentElement?.props.getProp("id")).toBe(undefined);
        expect(b.treeNode.parentElement?.props.getProp("id")).toBe(undefined);
        expect(c.treeNode.parentElement?.props.getProp("id")).toBe(undefined);
    });

    test("replaceChildren", () => {
        root.treeNode.insert(a);
        root.treeNode.insert(b);
        root.treeNode.insert(c);
        root.treeNode.replaceChildren([d, undefined, null, e, f]);
        expect(mapResult(root.treeNode.children)).toEqual(["d", "e", "f"]);
    });

    describe("integrates with RootEmulator", () => {
        test("nodes detached from root have undefined root core references", () => {
            // A -> B -> C
            b.treeNode.insert(c);
            a.treeNode.insert(b);

            expect(a.root.getAttachedRoot()).toBe(undefined);
            expect(b.root.getAttachedRoot()).toBe(undefined);
            expect(c.root.getAttachedRoot()).toBe(undefined);
        });

        test("once a node is attached to the root, it propagates the root reference", () => {
            // Root -> A -> B -> C
            b.treeNode.insert(c);
            a.treeNode.insert(b);
            root.treeNode.insert(a);
            expect(a.root.getAttachedRoot()).toBe(root);
            expect(b.root.getAttachedRoot()).toBe(root);
            expect(c.root.getAttachedRoot()).toBe(root);
        });

        test("once a node is detached from the root, it propagates the severed root reference", () => {
            // Root -> A -> ..... B -> C
            b.treeNode.insert(c);
            a.treeNode.insert(b);
            root.treeNode.insert(a);
            a.treeNode.remove(b);
            expect(a.root.getAttachedRoot()).toBe(root);
            expect(b.root.getAttachedRoot()).toBe(undefined);
            expect(c.root.getAttachedRoot()).toBe(undefined);
        });
    });

    describe("shell methods", () => {
        let root: Termscape.RootElement;
        let a: Termscape.BoxElement;
        let b: Termscape.BoxElement;
        let c: Termscape.BoxElement;
        let d: Termscape.BoxElement;
        let e: Termscape.BoxElement;
        let f: Termscape.BoxElement;

        beforeEach(() => {
            root = termscape.create.root({ startOnCreate: false });
            a = termscape.create.box({ setup: (self) => self.setProp("id", "a") });
            b = termscape.create.box({ setup: (self) => self.setProp("id", "b") });
            c = termscape.create.box({ setup: (self) => self.setProp("id", "c") });
            d = termscape.create.box({ setup: (self) => self.setProp("id", "d") });
            e = termscape.create.box({ setup: (self) => self.setProp("id", "e") });
            f = termscape.create.box({ setup: (self) => self.setProp("id", "f") });
        });

        const map = (c: Termscape.DomElement[]) => c.map((c) => c.getProp("id"));

        test("appendChild & children getter", () => {
            a.appendChild(b);
            a.appendChild(c);
            a.appendChild(d);
            expect(map(a.children)).toEqual(["b", "c", "d"]);
        });

        test("insertBefore child not child", () => {
            a.appendChild(b);
            a.appendChild(c);
            a.insertBefore(d, b);
            expect(map(a.children)).toEqual(["d", "b", "c"]);
        });

        test("insertBefore child is child", () => {
            a.appendChild(b);
            a.appendChild(c);
            a.appendChild(d);
            a.insertBefore(c, b);
            expect(map(a.children)).toEqual(["c", "b", "d"]);
        });

        test("replaceChildren", () => {
            a.appendChild(b);
            a.appendChild(c);
            a.appendChild(d);
            a.replaceChildren([d, undefined, null, e, f]);
            expect(map(a.children)).toEqual(["d", "e", "f"]);
        });

        test("firstElementChild", () => {
            a.appendChild(b);
            a.appendChild(c);
            a.appendChild(d);
            expect(a.firstElementChild).toBe(b);
        });

        test("lastElementChild", () => {
            a.appendChild(b);
            a.appendChild(c);
            a.appendChild(d);
            expect(a.lastElementChild).toBe(d);
        });
    });
});
