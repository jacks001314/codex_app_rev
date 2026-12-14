import fs from "node:fs";
import { openArchives, readerFor, closeArchives } from "./reader-261209.mjs";
import { APP_VERSION, WORK, OUT, PREV_OUT } from "./ver-261209.mjs";
const opened = openArchives(); const r = readerFor(opened);
const DESC = "webview/assets/async/897228.23e5da3446.js";
const NAV = "webview/assets/async/610328.76ea21ce4f.js";
const VIS = "webview/assets/async/545487.b340e25ff0.js";
const LOAD = "webview/assets/async/925098.35be929f0b.js";
const descText = r.readText(DESC), navText = r.readText(NAV), visText = r.readText(VIS), loadText = r.readText(LOAD);
function skipToken(s, i) { const q = s[i]; i++; while (i < s.length) { if (s[i] === "\\") { i += 2; continue; } if (s[i] === q) return i + 1; i++; } return s.length; }
function balanced(s, open, o = "{", c = "}") { let i = open, d = 0; while (i < s.length) { const ch = s[i]; if (ch === '"' || ch === "'" || ch === "`") { i = skipToken(s, i); continue; } if (ch === o) d++; else if (ch === c) { d--; if (!d) return s.slice(open, i + 1); } i++; } return null; }
const arrAfter = (s, marker) => { const at = s.indexOf(marker); if (at < 0) return null; const open = s.indexOf("[", at); return balanced(s, open, "[", "]"); };
const objAfter = (s, marker) => { const at = s.indexOf(marker); if (at < 0) return null; const open = s.indexOf("{", at); return balanced(s, open, "{", "}"); };
const descArr = arrAfter(descText, "HX:[") || "[]";
const descriptors = [...descArr.matchAll(/\{\s*slug:"([a-z0-9-]+)"(?:\s*,\s*appRoute:"([^"]+)")?\s*\}/g)].map((m) => ({ slug: m[1], appRoute: m[2] ?? null }));
const navOrder = (arrAfter(navText, "eX=[") || "[]").replace(/^\[|\]$/g, "").split(",").map((x) => x.replace(/"/g, "").trim()).filter(Boolean);
const groupsAt = navText.indexOf('[{key:"profile"');
const groupsArr = groupsAt >= 0 ? balanced(navText, groupsAt, "[", "]") : "[]";
const navGroups = [];
for (const m of groupsArr.matchAll(/\{key:"([a-z0-9-]+)",heading:([\s\S]*?),slugs:\[([^\]]*)\]\}/g)) navGroups.push({ key: m[1], heading: /id:"([^"]+)"/.exec(m[2])?.[1] ?? null, slugs: [...m[3].matchAll(/"([a-z0-9-]+)"/g)].map((x) => x[1]) });
const capObj = objAfter(visText, "ea={") || "{}";
const capability = {}; for (const m of capObj.matchAll(/(?:"([a-z0-9-]+)"|([a-z0-9-]+)):"([A-Za-z]+)"/g)) capability[m[1] ?? m[2]] = m[3];
const allowedOnWeb = [...(arrAfter(visText, "eo=[") || "[]").matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
const loadAt = loadText.indexOf('"general-settings":');
const cAt = loadText.lastIndexOf("={", loadAt);
const loaderObj = cAt >= 0 ? balanced(loadText, cAt + 1, "{", "}") : null;
const alias = new Map();
for (const m of loadText.matchAll(/(?:^|[,;])\s*([A-Za-z_$][\w$]*)=\(0,i\.e\)\(async\(\(\)=>[\s\S]{0,900}?\)\.([A-Za-z0-9_$]+)\)/g)) alias.set(m[1], { component: m[2], expr: m[0] });
for (const m of loadText.matchAll(/(?:^|[,;])\s*([A-Za-z_$][\w$]*)=\(0,i\.e\)\(([A-Za-z_$][\w$]*(?:\.[A-Za-z0-9_$]+)?)\)/g)) if (!alias.has(m[1])) alias.set(m[1], { component: null, expr: m[0], ref: m[2] });
function splitTop(obj) {
  const src = obj.slice(1, -1); const out = []; let i = 0, start = 0, depth = 0;
  while (i < src.length) {
    const ch = src[i];
    if (ch === '"' || ch === "'" || ch === "`") { i = skipToken(src, i); continue; }
    if (ch === "{" || ch === "[" || ch === "(") depth++;
    else if (ch === "}" || ch === "]" || ch === ")") depth--;
    else if (ch === "," && depth === 0) { out.push(src.slice(start, i)); start = i + 1; }
    i++;
  }
  if (src.slice(start).trim()) out.push(src.slice(start));
  return out;
}
const slugChunks = {};
if (loaderObj) for (const entry of splitTop(loaderObj)) {
  const m = /^\s*(?:"([a-z0-9-]+)"|([a-z0-9-]+))\s*:\s*([\s\S]+)$/.exec(entry);
  if (!m) continue;
  const slug = m[1] ?? m[2]; let expr = m[3];
  const ids = [...expr.matchAll(/n\.e\((\d+)\)/g)].map((x) => x[1]);
  let component = /\)\.([A-Za-z0-9_$]+)\)\s*$/.exec(expr)?.[1] ?? null;
  if (!ids.length && /^[A-Za-z_$][\w$]*$/.test(expr.trim())) {
    const a = alias.get(expr.trim());
    if (a) { for (const id of a.expr.matchAll(/n\.e\((\d+)\)/g)) ids.push(id[1]); component ??= a.component; }
  }
  slugChunks[slug] = { component, chunks: [...new Set(ids)].map((id) => ({ id, file: JSON.parse(fs.readFileSync(WORK + "/chunk-map.json", "utf8")).js[id] ?? null })) };
}
const old = JSON.parse(fs.readFileSync(PREV_OUT + "/settings/_SETTINGS_MAP.json", "utf8"));
const cur = descriptors.map((d) => d.slug);
const out = { generated_at: new Date().toISOString(), source: { archives: ["app.asar", "webview.asar"], descriptor_chunk: DESC, nav_chunk: NAV, visibility_chunk: VIS, loader_chunk: LOAD, app_version: APP_VERSION }, slug_list: cur, nav_order_list: navOrder, descriptor_order: descriptors, default_section: descriptors[0]?.slug ?? null, default_section_note: "取描述符表第一项；未找到独立默认常量（C 级）。", nav_groups: navGroups, allowed_on_web: allowedOnWeb, capability, slug_chunks: slugChunks, diff_26_1117: { slug_list_added: cur.filter((s) => !old.slug_list.includes(s)), slug_list_removed: old.slug_list.filter((s) => !cur.includes(s)), capability_added: Object.keys(capability).filter((k) => !(k in old.capability)), capability_removed: Object.keys(old.capability).filter((k) => !(k in capability)), allowed_on_web_added: allowedOnWeb.filter((s) => !old.allowed_on_web.includes(s)), allowed_on_web_removed: old.allowed_on_web.filter((s) => !allowedOnWeb.includes(s)) }, coverage: { slug_list: cur.length, nav_order_list: navOrder.length, descriptor_order: descriptors.length, nav_groups: navGroups.length, capability: Object.keys(capability).length, allowed_on_web: allowedOnWeb.length, slug_chunks: Object.keys(slugChunks).length, slug_chunks_with_ids: Object.values(slugChunks).filter((x) => x.chunks.length).length } };
fs.mkdirSync(OUT + "/settings", { recursive: true });
fs.writeFileSync(OUT + "/settings/_SETTINGS_MAP.json", JSON.stringify(out, null, 1));
console.log(JSON.stringify(out.coverage));
console.log("slugs:", cur.join(", "));
navGroups.forEach((g) => console.log(g.key, "(" + g.slugs.length + "):", g.slugs.join(",")));
console.log("web:", allowedOnWeb.join(","));
console.log("added", out.diff_26_1117.slug_list_added, "removed", out.diff_26_1117.slug_list_removed);
console.log("cap added", out.diff_26_1117.capability_added, "removed", out.diff_26_1117.capability_removed);
console.log("web added", out.diff_26_1117.allowed_on_web_added, "removed", out.diff_26_1117.allowed_on_web_removed);
closeArchives(opened);
