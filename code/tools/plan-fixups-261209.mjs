import fs from "node:fs";
import { WORK } from "./ver-261209.mjs";
const file = process.argv[2] ?? WORK + "/extract-plan.json";
const plan = JSON.parse(fs.readFileSync(file, "utf8"));
const byModule = (name) => plan.find((m) => m.module === name);
const push = (module, path, bytes, why) => {
  const m = byModule(module);
  if (!m) return false;
  if (m.files.some((f) => f.path === path)) return false;
  m.files.push({ file: path.split("/").pop(), path, bytes, messages: 0, score: 0, selected_by: why, namespaces: [] });
  return true;
};
const SETTINGS = [
  ["webview/assets/async/897228.23e5da3446.js", 2487679, "settings-descriptors"],
  ["webview/assets/async/925098.35be929f0b.js", 1850691, "settings-loader"],
  ["webview/assets/async/610328.76ea21ce4f.js", 95211, "settings-nav"],
  ["webview/assets/async/545487.b340e25ff0.js", 140188, "settings-visibility"],
];
const EVIDENCE = [
  ["misc", "webview/assets/async/217199.0e56d54041.js", 57842, "doc:workspace-invite"],
  ["left-nav", "webview/assets/async/916431.4080bc2487.js", 33518, "doc:library-nav"],
];
let added = 0;
for (const [path, bytes, why] of SETTINGS) added += push("settings", path, bytes, why) ? 1 : 0;
const entries = JSON.parse(fs.readFileSync(WORK + "/chunk-map.json", "utf8")).entry_chunks ?? [];
for (const e of entries) added += push("app-shell", "webview/assets/" + e, 0, "entry-chunk") ? 1 : 0;
for (const [mod, path, bytes, why] of EVIDENCE) added += push(mod, path, bytes, why) ? 1 : 0;

const seen = new Map();
let dropped = 0;
for (const m of plan) {
  for (const f of m.files) {
    const prev = seen.get(f.path);
    if (!prev) { seen.set(f.path, { module: m.module, f }); continue; }
    const keepPrev = String(prev.f.selected_by).startsWith("settings-") || (prev.f.messages ?? 0) >= (f.messages ?? 0);
    const keep = keepPrev ? prev : { module: m.module, f };
    const dropModule = keepPrev ? m.module : prev.module;
    const dropPath = keepPrev ? f.path : prev.f.path;
    const target = byModule(dropModule);
    target.files = target.files.filter((x) => x.path !== dropPath);
    seen.set(f.path, keep);
    dropped++;
    console.log("dedupe drop", dropPath.split("/").pop(), "from", dropModule, "keep", keep.module);
  }
}
fs.writeFileSync(file, JSON.stringify(plan, null, 1));
console.log("added", added, "dropped", dropped, "total", plan.reduce((s, m) => s + m.files.length, 0));
