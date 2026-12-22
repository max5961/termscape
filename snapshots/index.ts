import path from "node:path";
import fs from "node:fs";
/**
 * Import all snapshot cases
 *
 * Run each case
 *
 * Each case must end in a promise that ends ends when the root is done with its
 * `After` process
 *
 * Each case must know that it exists within `snapshots/cases`.  This could easily
 * be done with env vars, but then if there is an error regarding these vars whether
 * that be forgetting to pass in the env var, then we might end up overwriting
 * `.expected` snapshots. If the case is being ran in snapshots/cases, then it
 * must only write `.actual` files.
 * */

process.env.SNAPSHOT_TESTING = true;

(async () => {
    const dirname = path.join(import.meta.dirname, "cases");
    const files = fs
        .readdirSync(path.join(dirname))
        .filter((f) => f.endsWith(".js"))
        .map((f) => path.join(dirname, f));

    for (let i = 0; i < files.length; ++i) {
        const e = await import(files[i]);
        if (typeof e?.default === "function") {
            e.default();
        }
    }
})();
