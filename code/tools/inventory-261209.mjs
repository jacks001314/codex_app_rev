import { buildInventory } from "./reader-261209.mjs";
const { rows, byExt, byArchive } = buildInventory();
console.log("entries", rows.length);
for (const [a, v] of byArchive) console.log(a.padEnd(14), String(v.n).padStart(6), "files", (v.bytes / 1048576).toFixed(1).padStart(9), "MB");
console.log([...byExt].sort((x, y) => y[1].bytes - x[1].bytes).slice(0, 25).map(([ext, v]) => "  " + ext.padEnd(14) + String(v.n).padStart(6) + " files " + (v.bytes / 1048576).toFixed(1).padStart(9) + " MB").join("\n"));
