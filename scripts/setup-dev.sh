#!/usr/bin/env bash

# setup a simple dev/ folder with templates for sandboxing and snapshot testing

tsconfig=\
'''
{
    "extends": "../tsconfig.json",
    "compilerOptions": {
        "rootDir": "../",
        "outDir": "../dev/dist",
        "stripInternal": false
    },
    "include": ["../dev/*.ts", "../src/*.ts"]
}
'''

index=\
'''
import snapshot from "./snapshots/snapshot.js";
import { scratchpad } from  "./scratchpad.js"

const run = {
    snapshot,
    scratchpad
} as const;

run.scratchpad();
'''

snapshot=\
'''
import termscape from "../../src/index.js";

/**
 * Example snapshot case
 * */
export default function snapshot() {
    const root = termscape.create.testRoot({
        after: {
            category: "foo.bar",
            name: "baz",
            port: false,
            replay: {
                type: "interactive",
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
'''

scratchpad=\
'''
import termscape, { key } from "../src/index.js";

/**
 * Usage:
 * - Toggle `backgroundColor` with `<A-j>` and `<A-k>`
 * */
export function scratchpad() {
    const root = termscape.create.root({
        writeMode: "cell",
        altScreen: true,
    });

    root.addKeyListener("q", () => root.exit());

    termscape.create.box({
        parent: root,
        style: {
            height: 10,
            width: 20,
            borderStyle: "round",
            backgroundColor: "cyan",
        },
        props: {
            titleTopCenter: { textContent: " example " },
        },
        setup: (self) => {
            self.addKeyListener(key.alt.input("j"), () => {
                self.style.backgroundColor = "red";
            });
            self.addKeyListener(key.alt.input("k"), () => {
                self.style.backgroundColor = "cyan";
            });
        },
    });
}
'''

readme=\
'''
"tldr..."
'''


write_file() {
    [[ -f "${file}" ]] && rm "${file}"

    mkdir -p "$(dirname "${file}")"

    i=0
    nl="$(echo "${contents}" | wc -l)"
    while IFS= read -r line; do
        ((++i == 1 || i == nl)) && continue
        echo "${line}" >> "${file}"
    done <<< "${contents}"
}

overwrite_check() {
    if [[ -d "dev" ]]; then
        read -rp "  dev/ already exists. Overwrite existing files? [type YES]: " answer

        if [[ $answer != "YES" ]]; then
            echo "  setup cancelled"
            exit 1
        else
            echo "  Overwriting existing dev/ files..."
        fi
    fi
}

main() {
    overwrite_check

    echo "  Creating dev/ folder..."
    mkdir -p dev

    # write tsconfig.json
    contents="${tsconfig}"
    file="dev/tsconfig.json"
    write_file

    # write index.ts
    contents="${index}"
    file="dev/index.ts"
    write_file

    # write snapshot.ts
    contents="${snapshot}"
    file="dev/snapshots/snapshot.ts"
    write_file

    # write scratchpad.ts
    contents="${scratchpad}"
    file="dev/scratchpad.ts"
    write_file

    echo "  dev/ folder created"
    echo "  Run with: npm run dev"
    exit "$?"
}

main
