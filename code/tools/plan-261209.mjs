import fs from "node:fs";
import { WORK } from "./ver-261209.mjs";
const data = JSON.parse(fs.readFileSync(WORK + "/chunk-modules.json", "utf8"));
const map = JSON.parse(fs.readFileSync(WORK + "/chunk-map.json", "utf8"));
const inv = JSON.parse(fs.readFileSync("inventories/inventory-261209.json", "utf8"));
const byBase = new Map();
for (const [id, p] of Object.entries(map.js)) byBase.set(p.split("/").pop(), p);
for (const e of inv.entries) if (!e.d && /^webview\/assets\//.test(e.p)) byBase.set(e.p.split("/").pop(), e.p);
const CAPS = { learning: [17, 12 * 1048576], settings: [28, 11 * 1048576], conversation: [19, 10 * 1048576], "chatgpt-surfaces": [46, 20 * 1048576], business: [20, 12 * 1048576], spaces: [15, 8 * 1048576], composer: [11, 6 * 1048576], "left-nav": [11, 6 * 1048576], editors: [9, 5 * 1048576], "enterprise-trust": [14, 8 * 1048576], plugins: [13, 7 * 1048576], "app-shell": [9, 4 * 1048576], "workspace-agents": [10, 5 * 1048576], profile: [8, 4 * 1048576], dot: [14, 7 * 1048576], "image-editing": [8, 4 * 1048576], misc: [10, 4 * 1048576], writing: [6, 3 * 1048576], voice: [5, 2 * 1048576], mobile: [3, 2 * 1048576], "codex-micro": [2, 2 * 1048576] };
const plan = []; const globalSeen = new Set();
for (const { module, chunks } of data) {
  const [maxFiles, maxBytes] = CAPS[module] ?? [6, 2 * 1048576];
  const sorted = [...chunks].sort((a, b) => (b.score || b.messages) - (a.score || a.messages) || a.bytes - b.bytes);
  const picked = []; let bytes = 0;
  for (const c of sorted) {
    const path = byBase.get(c.file);
    if (!path || globalSeen.has(path)) continue;
    if (picked.length >= maxFiles || bytes + c.bytes > maxBytes) continue;
    globalSeen.add(path); bytes += c.bytes;
    picked.push({ file: c.file, path, bytes: c.bytes, messages: c.messages, score: c.score, selected_by: "namespace-score", namespaces: (c.namespaces || []).map(([n, k]) => n + ":" + k).slice(0, 4) });
  }
  plan.push({ module, files: picked });
  console.log(module.padEnd(20), String(picked.length).padStart(3), "files", (bytes / 1048576).toFixed(1).padStart(6) + "MB");
}
fs.writeFileSync(WORK + "/extract-plan.json", JSON.stringify(plan, null, 1));
console.log("total", plan.reduce((s, m) => s + m.files.length, 0), "files", (plan.reduce((s, m) => s + m.files.reduce((x, f) => x + f.bytes, 0), 0) / 1048576).toFixed(1) + "MB");
