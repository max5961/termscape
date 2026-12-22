import path from "node:path";
import fs from "node:fs";
import { Ansi } from "../src/core/Ansi.js";

process.env.SNAPSHOT_TESTING = true;

(async () => {
    const cases = path.join(import.meta.dirname, "cases");

    const files = fs
        .readdirSync(cases)
        .filter((f) => f.endsWith(".js"))
        .map((f) => path.join(cases, f));

    for (let i = 0; i < files.length; ++i) {
        const e = await import(files[i]);
        if (typeof e?.default === "function") {
            e.default();
        }
    }

    // Need to make a list of all the files that we imported so that we can
    // make sure to only test snapshots for those files.  Otherwise, old snapshots
    // that weren't properly deleted can still be tested.  In order to do this,
    // the After class must be Promise based when running its execution.  This is
    // why we need to do the setTimeout here...and the current implementation wouldn't
    // necessarily scale if it takes more than 1000ms to import and run each case
    //
    // We also need to introduce a function to overwrite the snapshots, which would
    // make it easier to cleanup old tests for when we know everything is passing
    // correctly.  Conversely, we could also delete (or move) snapshots that don't have
    // a corresponding case file into an archival folder.
    return new Promise<void>((res) => {
        setTimeout(() => {
            res();
        }, 1000);
    });
})().then(() => {
    const framespath = path.join(process.cwd(), "snapshots/frames");
    const frames = fs.readdirSync(framespath, "utf8");

    const comparisons: Record<string, string[]> = {};
    for (const f of frames) {
        const name = f.replace(/\.actual/gm, "").replace(/\.expected/gm, "");

        comparisons[name] ??= [];
        comparisons[name].push(fs.readFileSync(path.join(framespath, f), "utf8"));
    }

    const results = { pass: 0, fail: [] as string[] };
    for (const key in comparisons) {
        const pass = comparisons[key].every((frame) => frame === comparisons[key][0]);

        if (pass) ++results.pass;
        else results.fail.push(key);

        const message = `  ${pass ? Ansi.color.green : Ansi.color.red}${pass ? "✔" : "✗"} ${key}${Ansi.reset}`;
        console.log(message);
    }

    console.log(
        `\n${Ansi.color.yellow}[ ${results.pass} / ${results.pass + results.fail.length} ] passed${Ansi.reset}`,
    );
});
