import fs from "node:fs";
import path from "node:path";
import { APP_VERSION, OUT } from "./ver-261209.mjs";
const mods = fs.readdirSync(OUT, { withFileTypes: true }).filter((e) => e.isDirectory() && !e.name.startsWith("_")).map((e) => e.name);
const modules = [];
for (const mod of mods) {
  const idxPath = path.join(OUT, mod, "_INDEX.json");
  if (!fs.existsSync(idxPath)) continue;
  const files = JSON.parse(fs.readFileSync(idxPath, "utf8")).files ?? [];
  modules.push({ module: mod, files: files.length, removed_stale: 0, raw_bytes: files.reduce((s, f) => s + (f.raw_bytes ?? 0), 0), formatted_bytes: files.reduce((s, f) => s + (f.formatted_bytes ?? 0), 0) });
}
modules.sort((a, b) => b.raw_bytes - a.raw_bytes);
const totals = { chunks: modules.reduce((s, m) => s + m.files, 0), raw_bytes: modules.reduce((s, m) => s + m.raw_bytes, 0), formatted_bytes: modules.reduce((s, m) => s + m.formatted_bytes, 0) };
fs.writeFileSync(path.join(OUT, "_MODULE_INDEX.json"), JSON.stringify({ generated_at: new Date().toISOString(), app_version: APP_VERSION, archives: ["app.asar", "webview.asar"], modules, totals }, null, 1));
console.log("modules", modules.length, JSON.stringify(totals));
