import fs from "node:fs";
import path from "node:path";
import { APP_VERSION, OUT, PREV_OUT } from "./ver-261209.mjs";
const ROOTS = [OUT + "/app-shell", OUT + "/settings", OUT + "/left-nav", OUT + "/composer", OUT + "/main-process/build"];
const out = new Map();
function add(id, titleIntl, tail, file) {
  if (!/^[a-z][A-Za-z0-9_.-]*$/.test(id)) return;
  const keys = [...tail.matchAll(/key:\s*"([^"]+)"/g)].map((x) => x[1]);
  const scope = /shortcutScope:\s*"([^"]+)"/.exec(tail)?.[1] ?? null;
  const avail = /availableIn:\s*\[([^\]]*)\]/.exec(tail)?.[1]?.replace(/"/g, "") ?? null;
  const access = /requiredAccess:\s*"([^"]+)"/.exec(tail)?.[1] ?? null;
  const menu = /menuTitle:\s*"([^"]+)"/.exec(tail)?.[1] ?? null;
  const rec = out.get(id) ?? { id, title_intl: titleIntl ?? `codex.command.${id}`, description_intl: `codex.commandDescription.${id}`, default_keybindings: [], shortcut_scope: scope, required_access: access, menu_title: menu, available_in: avail, files: [] };
  for (const k of keys) if (!rec.default_keybindings.includes(k)) rec.default_keybindings.push(k);
  rec.shortcut_scope ??= scope; rec.required_access ??= access; rec.menu_title ??= menu; rec.available_in ??= avail;
  if (!rec.files.includes(file)) rec.files.push(file);
  out.set(id, rec);
}
for (const root of ROOTS) {
  if (!fs.existsSync(root)) continue;
  for (const f of fs.readdirSync(root).filter((x) => x.endsWith(".js"))) {
    const t = fs.readFileSync(path.join(root, f), "utf8");
    if (!t.includes("codex.command") && !t.includes("codex.commandDescription")) continue;
    const aliases = [...t.matchAll(/([A-Za-z_$][\w$]*)\s*=\s*n\("Wl9y"\)/g)].map((m) => m[1]);
    for (const a of aliases) {
      const re = new RegExp("\\.\\.\\.\\(0," + a.replace(/\$/g, "\\$") + "\\.G\\)\\(\"([^\"]+)\"\\)", "g");
      let m; while ((m = re.exec(t)) !== null) add(m[1], `codex.command.${m[1]}`, t.slice(m.index, m.index + 1800), f);
    }
    if (/-868-/.test(f)) { const re = /\.\.\.n\("([^"]+)"\)/g; let m; while ((m = re.exec(t)) !== null) add(m[1], `codex.command.${m[1]}`, t.slice(m.index, m.index + 1800), f); }
    for (const m of t.matchAll(/id:"([A-Za-z][\w.-]+)",\s*titleIntlId:"(codex\.command[A-Za-z.]*)"/g)) add(m[1], m[2], t.slice(m.index, m.index + 1800), f);
    for (const m of t.matchAll(/id:"(artifacts\.[A-Za-z]+)"/g)) add(m[1], `codex.command.${m[1]}`, t.slice(m.index, m.index + 300), f);
    const numArrays = new Map();
    for (const m of t.matchAll(/([A-Za-z_$][\w$]*)=\[([\d\s,]+)\]/g)) numArrays.set(m[1], m[2].split(",").map((x) => Number(x.trim())).filter(Number.isFinite));
    for (const m of t.matchAll(/\.\.\.([A-Za-z_$][\w$]*)\.map\(e=>\(\{\s*id:`([A-Za-z]+)\$\{e\}`/g)) {
      for (const n of numArrays.get(m[1]) ?? []) add(`${m[2]}${n}`, `codex.command.${m[2]}${n}`, t.slice(m.index, m.index + 1800), f);
    }    for (const m of t.matchAll(/\[([\d\s,]+)\]\.map\(e=>\(\{\s*id:`([A-Za-z]+)\$\{e\}`/g)) {
      const nums = m[1].split(",").map((x) => Number(x.trim())).filter(Number.isFinite);
      for (const n of nums) add(`${m[2]}${n}`, `codex.command.${m[2]}${n}`, t.slice(m.index, m.index + 1800), f);
    }
  }
}
const list = [...out.values()].sort((a, b) => a.id.localeCompare(b.id));
const oldJson = JSON.parse(fs.readFileSync(PREV_OUT + "/main-process/_COMMAND_TABLE.json", "utf8"));
const old = new Map(oldJson.commands.map((c) => [c.id, c]));
const added = list.filter((c) => !old.has(c.id)), removed = [...old.values()].filter((c) => !out.has(c.id));
console.log("commands new", list.length, "old", old.size, "added", added.length, "removed", removed.length);
console.log("added:", added.map((c) => c.id).join(", "));
console.log("removed:", removed.map((c) => c.id).join(", "));
console.log("with keybindings", list.filter((c) => c.default_keybindings.length).length);
fs.writeFileSync(OUT + "/main-process/_COMMAND_TABLE.json", JSON.stringify({ generated_at: new Date().toISOString(), app_version: APP_VERSION, source: "renderer spread/literal/template command registries + main-process `...n(id)`", note: "命令注册表同时存在于渲染层与主进程；按 id 合并。模板族（recentThread/environmentAction/thread）从源码里的数组字面量还原。", count: list.length, commands: list, diff_26_1117: { added: added.map((c) => c.id), removed: removed.map((c) => c.id) } }, null, 1));

