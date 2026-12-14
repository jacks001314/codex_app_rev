import fs from "node:fs";
import path from "node:path";
import { AsarArchive } from "./asar.mjs";
import { APP_ASAR, WEBVIEW_ASAR, INVENTORY } from "./ver-261209.mjs";

export const ARCHIVES = [
  { name: "app.asar", path: APP_ASAR },
  { name: "webview.asar", path: WEBVIEW_ASAR },
];

export function openArchives() {
  return ARCHIVES.map((a) => ({ ...a, ar: new AsarArchive(a.path) }));
}

export function readerFor(opened) {
  const byName = new Map(opened.map((o) => [o.name, o.ar]));
  return {
    archiveOf(p) {
      return p.startsWith("webview/") ? "webview.asar" : "app.asar";
    },
    stat(p) {
      return byName.get(this.archiveOf(p))?.stat(p) ?? null;
    },
    read(p) {
      return byName.get(this.archiveOf(p))?.read(p) ?? null;
    },
    readText(p) {
      const buf = this.read(p);
      return buf === null ? null : buf.toString("utf8");
    },
  };
}

export function closeArchives(opened) {
  for (const o of opened) o.ar.close();
}

function walkAll() {
  const rows = [];
  for (const a of openArchives()) {
    for (const e of a.ar.walk()) {
      rows.push({
        p: e.path,
        s: e.dir ? 0 : Number(e.node.size ?? 0),
        u: Boolean(e.node.unpacked),
        d: e.dir,
        x: e.dir ? "" : path.extname(e.path).toLowerCase(),
        a: a.name,
      });
    }
    a.ar.close();
  }
  rows.sort((x, y) => (x.p < y.p ? -1 : x.p > y.p ? 1 : 0));
  return rows;
}

export function buildInventory(outPath = INVENTORY) {
  const rows = walkAll();
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(
    outPath,
    JSON.stringify(
      {
        archives: ARCHIVES.map((a) => a.path),
        generatedAt: new Date().toISOString(),
        count: rows.length,
        entries: rows,
      },
      null,
      1,
    ),
  );
  const byExt = new Map();
  for (const r of rows) {
    if (r.d) continue;
    const rec = byExt.get(r.x || "(none)") ?? { n: 0, bytes: 0 };
    rec.n++;
    rec.bytes += r.s;
    byExt.set(r.x || "(none)", rec);
  }
  const byArchive = new Map();
  for (const r of rows) {
    if (r.d) continue;
    const rec = byArchive.get(r.a) ?? { n: 0, bytes: 0 };
    rec.n++;
    rec.bytes += r.s;
    byArchive.set(r.a, rec);
  }
  return { rows, byExt, byArchive };
}
