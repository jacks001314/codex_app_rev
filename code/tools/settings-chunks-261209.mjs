import fs from "node:fs";
const map = JSON.parse(fs.readFileSync("code/app-261209/settings/_SETTINGS_MAP.json", "utf8"));
const cat = JSON.parse(fs.readFileSync("code/app-261209/_catalog/i18n-messages.json", "utf8"));
const bySlug = new Map();
for (const g of cat.groups) for (const m of g.messages) {
  for (const slug of map.slug_list) {
    if (m.id === `settings.nav.${slug}` || m.id === `settings.section.${slug}` || m.id.startsWith(`settings.${slug}.`)) {
      const rec = bySlug.get(slug) ?? new Map();
      for (const f of m.files) rec.set(f, (rec.get(f) ?? 0) + 1);
      bySlug.set(slug, rec);
    }
  }
}
const chunksOut = { _note: "slug → 承载该 slug 文案最多的 chunk（最多 5 个）。file 是 archive 内 basename，不一定在本次快照中抽取；要复核请按 app.asar 路径读取。" };
for (const slug of map.slug_list) { const rec = bySlug.get(slug) ?? new Map(); chunksOut[slug] = [...rec].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([file, count]) => ({ file, count })); }
fs.writeFileSync("code/app-261209/settings/_SETTINGS_CHUNKS.json", JSON.stringify(chunksOut, null, 1));
console.log("wrote _SETTINGS_CHUNKS.json");
