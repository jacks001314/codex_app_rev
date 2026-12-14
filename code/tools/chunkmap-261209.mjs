import fs from "node:fs";
import { openArchives, readerFor, closeArchives } from "./reader-261209.mjs";
import { INVENTORY, WORK } from "./ver-261209.mjs";
const opened = openArchives();
const r = readerFor(opened);
const html = r.readText("webview/index.html") ?? "";
const entries = [...html.matchAll(/<script type="module" src="\/assets\/([0-9]+\.[0-9a-f]+\.js)"><\/script>/g)].map((m) => m[1]);
let runtime = null, rt = "";
for (const f of entries) { const t = r.readText("webview/assets/" + f) ?? ""; if (t.includes("assets/async/") && t.includes("miniCssF")) { runtime = f; rt = t; break; } }
if (!runtime) throw new Error("runtime chunk not found");
function balanced(text, open, o, c) {
  let i = open, depth = 0;
  while (i < text.length) { const ch = text[i];
    if (ch === '"' || ch === "'" || ch === "`") { const q = ch; i++; while (i < text.length) { if (text[i] === "\\") { i += 2; continue; } if (text[i] === q) { i++; break; } i++; } continue; }
    if (ch === o) depth++; else if (ch === c) { depth--; if (!depth) return text.slice(open, i + 1); } i++; }
  return null;
}
function pairsObjectAfter(text, marker) {
  const at = text.indexOf(marker);
  if (at < 0) return null;
  let idx = at;
  while ((idx = text.indexOf("({", idx)) >= 0) { const open = idx + 1; if (/^\{(?:\d+(?:e\d+)?)\s*:\s*"[0-9a-f]+"/.test(text.slice(open, open + 40))) return balanced(text, open, "{", "}"); idx = open; }
  return null;
}
const parsePairs = (src) => { const out = new Map(); for (const m of (src || "").matchAll(/(\d+(?:e\d+)?)\s*:\s*"([0-9a-f]+)"/g)) out.set(String(Number(m[1])), m[2]); return out; };
const js = parsePairs(pairsObjectAfter(rt, "u.u=e=>"));
const css = parsePairs(pairsObjectAfter(rt, "u.miniCssF=e=>"));
const special = {};
for (const m of rt.matchAll(/(\d+)===e\?`assets\/\$\{e\}\.([0-9a-f]+)\.js`/g)) special[m[1]] = `webview/assets/${m[1]}.${m[2]}.js`;
const inv = JSON.parse(fs.readFileSync(INVENTORY, "utf8"));
const present = new Set(inv.entries.filter((e) => !e.d).map((e) => e.p));
const sizes = new Map(inv.entries.filter((e) => !e.d).map((e) => [e.p, e.s]));
const jsMap = {}; for (const [id, h] of js) jsMap[id] = special[id] ?? `webview/assets/async/${id}.${h}.js`; for (const id of Object.keys(special)) if (!jsMap[id]) jsMap[id] = special[id];
const cssMap = {}; for (const [id, h] of css) cssMap[id] = `webview/assets/async/${h}.css`;
const map = { generated_at: new Date().toISOString(), archives: ["app.asar", "webview.asar"], entry_chunks: entries, runtime_chunk: "webview/assets/" + runtime, js: jsMap, css: cssMap, special_chunks: special };
let missingJs = 0, missingCss = 0, total = 0; const missingList = [];
for (const p of Object.values(map.js)) { if (!present.has(p)) { missingJs++; if (missingList.length < 10) missingList.push(p); } total += sizes.get(p) || 0; }
for (const p of Object.values(map.css)) if (!present.has(p)) missingCss++;
console.log("js ids", js.size, "keys", Object.keys(jsMap).length, "special", Object.keys(special).length, "css ids", css.size, "missing js", missingJs, "missing css", missingCss, "mapped js MB", (total / 1048576).toFixed(1));
if (missingList.length) console.log("sample missing", missingList.join(", "));
fs.mkdirSync(WORK, { recursive: true });
fs.writeFileSync(WORK + "/chunk-map.json", JSON.stringify(map));
closeArchives(opened);
