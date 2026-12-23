// // Hash each test case name to an array containing the .actual and .expected files
// const comparisons: Record<string, string[]> = {};
// for (const f of frames) {
//     const name = f.replace(/\.(actual|expected)$/gm, "");
//     comparisons[name] ??= [];
//     comparisons[name].push(f);
//
//     // Ensure that each snapshot has a corresponding case file and vice versa.
//     // If there are any files that need to be cleaned up they are put into .archive.
//     for (const key in comparisons) {
//         const hasNoCaseFile = !fs.existsSync(
//             path.join(this.config.path.build.cases, `${key}.js`),
//         );
//         if (hasNoCaseFile) {
//             console.warn(
//                 `${Ansi.color.yellow}Case file missing for [${key}].  Moving snapshots to [${this.config.path.source.archive}]${Ansi.reset}`,
//             );
//             comparisons[key]?.forEach((f) => {
//                 fs.renameSync(
//                     path.join(this.config.path.source.frames, f),
//                     path.join(this.config.path.source.archive, f),
//                 );
//             });
//             delete comparisons[key];
//             continue;
//         }
//     }
//
//     // Compute results. Equality check contents of each comparison file
//     const results = {
//         pass: 0,
//         fail: [] as string[],
//         invalidCounts: new Set<string>(),
//     };
//     for (const key in comparisons) {
//         comparisons[key] = comparisons[key]?.map((f) => {
//             return fs.readFileSync(
//                 path.join(this.config.path.source.frames, f),
//                 "utf-8",
//             );
//         });
//
//         const invalid = comparisons[key]?.length !== 2;
//         if (invalid) {
//             results.invalidCounts.add(key);
//         }
//
//         const pass = comparisons[key].every(
//             (frame) => frame === comparisons[key][0],
//         );
//         if (!invalid) {
//             if (pass) ++results.pass;
//             else if (!invalid) results.fail.push(key);
//         }
//
//         const msg = `  ${pass ? Ansi.color.green : Ansi.color.red}${pass ? "✔" : "✗"} ${key}${Ansi.reset}`;
//         const invalidmsg = `  ${Ansi.color.yellow + Ansi.effects.strikethrough}✗ ${key} [invalid]${Ansi.reset}`;
//
//         console.log(invalid ? invalidmsg : msg);
//     }
// }
