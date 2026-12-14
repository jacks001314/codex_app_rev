import fs from "node:fs";
import crypto from "node:crypto";
import { openArchives, readerFor, closeArchives } from "./reader-261209.mjs";
import { APP_VERSION, BUILD_NUMBER, MSIX_VERSION, RUNTIME_VERSION, INVENTORY, WORK, OUT, INSTALL_ROOT, RUNTIME_ROOT } from "./ver-261209.mjs";
const opened = openArchives(); const r = readerFor(opened);
const pkg = JSON.parse(r.readText("package.json"));
closeArchives(opened);
const xml = fs.readFileSync(INSTALL_ROOT + "/AppxManifest.xml", "utf8");
const rt = JSON.parse(fs.readFileSync(RUNTIME_ROOT + "/runtime.json", "utf8"));
const inv = JSON.parse(fs.readFileSync(INVENTORY, "utf8"));
const chunkMap = JSON.parse(fs.readFileSync(WORK + "/chunk-map.json", "utf8"));
const modIdx = JSON.parse(fs.readFileSync(OUT + "/_MODULE_INDEX.json", "utf8"));
const files = inv.entries.filter((e) => !e.d);
const byExt = new Map(); for (const e of files) { const rec = byExt.get(e.x || "(none)") ?? { files: 0, bytes: 0 }; rec.files++; rec.bytes += e.s; byExt.set(e.x || "(none)", rec); }
const asyncJs = files.filter((e) => e.p.startsWith("webview/assets/async/") && e.x === ".js");
const asyncCss = files.filter((e) => e.p.startsWith("webview/assets/async/") && e.x === ".css");
const caps = [...xml.matchAll(/<(?:rescap|uap11|Capability)?:?Capability Name="([^"]+)"/g)].map((m) => m[1]);
const uniq = (a) => [...new Set(a)];
const sha = (p) => { const h = crypto.createHash("sha256"); const fd = fs.openSync(p, "r"); const buf = Buffer.alloc(1 << 20); let pos = 0, n; while ((n = fs.readSync(fd, buf, 0, buf.length, pos)) > 0) { h.update(buf.subarray(0, n)); pos += n; } fs.closeSync(fd); return h.digest("hex").toUpperCase(); };
const stat = (p) => ({ size_bytes: fs.statSync(p).size, sha256: sha(p) });
const manifest = {
  schema_version: 8,
  collected_at: "2026-12-14",
  source: "local Windows MSIX installation (read-only)",
  package: {
    display_name: "ChatGPT", publisher: "OpenAI", publisher_id: "CN=50BDFD77-8903-4850-9FFE-6E8522F64D5B",
    identity: "OpenAI.Codex_2p2nqsd0c76g0", package_id: `OpenAI.Codex_${MSIX_VERSION}_x64__2p2nqsd0c76g0`,
    msix_version: MSIX_VERSION, app_version: APP_VERSION, codex_build_number: BUILD_NUMBER, codex_build_flavor: pkg.codexBuildFlavor,
    chromium: "159.0.8154.59", electron: "not_statically_verified", vite: "not_statically_verified (renderer bundler is Rspack since 26.1103)",
    typescript: "not_statically_verified", runtime_name: "owl", architecture: "x64", install_root: INSTALL_ROOT,
    owl_runtime_archive_sha: "dad9fa5c2bf55119a2d230bf34206bfd365784e29ee0cdb629b6fafa7b4df975",
    package_json: { name: pkg.name, product_name: pkg.productName, version: pkg.version, main: pkg.main, codex_build_flavor: pkg.codexBuildFlavor, codex_build_number: pkg.codexBuildNumber, codex_windows_app_contained_core: pkg.codexWindowsAppContainedCore },
    primary_runtime: { identity: "OpenAI.CodexPrimaryRuntime.v26-1209-1414-0", version: RUNTIME_VERSION, install_root: RUNTIME_ROOT, framework: true, node: rt.nodeVersion, python: rt.pythonVersion, pnpm: rt.pnpmVersion, artifact_tool: rt.artifactToolVersion, bundle_version: rt.bundleVersion, native_dependencies: rt.nativeDependencies, bundled_plugins: rt.bundledPlugins },
  },
  packaging: { asar_split: true, main_asar: "app/resources/app.asar", renderer_asar: "app/resources/webview.asar", note: "26.1209 把渲染层从 app.asar 拆到独立 webview.asar；主进程 app.asar 仅 27.4 MB。" },
  paths: {
    msix_entry: "app\\ChatGPT.exe", electron_main: "app.asar:.vite/build/early-bootstrap.js",
    electron_main_largest_chunk: "app.asar:.vite/build/early-bootstrap-916-e757f8dcf84b8754.js",
    preload: "app.asar:.vite/build/preload.js", codex_runtime: "app\\resources\\codex.exe", asar: "app\\resources\\app.asar", renderer_asar: "app\\resources\\webview.asar",
    webview_entry: "webview.asar:webview/index.html",
    renderer_entry_chunks: chunkMap.entry_chunks.map((f) => "webview.asar:webview/assets/" + f),
    renderer_runtime_chunk: "webview.asar:" + chunkMap.runtime_chunk,
    initial_css: null,
    settings_map: "code/app-261209/settings/_SETTINGS_MAP.json", app_server_methods: "code/app-261209/main-process/_APP_SERVER_METHODS.json",
    ipc_channels: "code/app-261209/main-process/_IPC_CHANNELS.json", command_table: "code/app-261209/main-process/_COMMAND_TABLE.json",
    routes: "code/app-261209/app-shell/_ROUTES.json", i18n_catalog: "code/app-261209/_catalog/i18n-messages.json",
  },
  files: {
    "app\\resources\\app.asar": stat(INSTALL_ROOT + "/app/resources/app.asar"),
    "app\\resources\\webview.asar": stat(INSTALL_ROOT + "/app/resources/webview.asar"),
    "app\\ChatGPT.exe": stat(INSTALL_ROOT + "/app/ChatGPT.exe"),
    "app\\Codex.exe": stat(INSTALL_ROOT + "/app/Codex.exe"),
    "app\\resources\\codex.exe": stat(INSTALL_ROOT + "/app/resources/codex.exe"),
    "app\\resources\\codex-code-mode-host.exe": stat(INSTALL_ROOT + "/app/resources/codex-code-mode-host.exe"),
    "app\\chrome.dll": stat(INSTALL_ROOT + "/app/chrome.dll"),
    "AppxManifest.xml": stat(INSTALL_ROOT + "/AppxManifest.xml"),
  },
  manifest_capabilities: {
    capabilities: uniq(caps),
    protocols: [...xml.matchAll(/<uap3:Protocol Name="([^"]+)"/g)].map((m) => m[1]),
    app_uri_handlers: [...xml.matchAll(/<uap3:Host Name="([^"]+)"/g)].map((m) => m[1]),
    file_extensions: [...xml.matchAll(/<uap:FileType>([^<]+)<\/uap:FileType>/g)].map((m) => m[1]),
    directory_context_menu_verb: /desktop5:Verb Id="([^"]+)"/.exec(xml)?.[1] ?? null,
    com_surrogate: { clsid: /com:Class Id="([^"]+)"/.exec(xml)?.[1] ?? null, path: "app/resources/native/windows-account.node", threading: "STA" },
    services: [{ name: /desktop6:Service Name="([^"]+)"/.exec(xml)?.[1] ?? null, executable: "app/resources/codex-windows-sandbox-service.exe", startup: "auto", account: "localSystem" }],
    execution_aliases: [...xml.matchAll(/<desktop:ExecutionAlias Alias="([^"]+)"/g)].map((m) => m[1]),
    startup_task: "App (Enabled=false, DisplayName=ChatGPT)",
    app_extension: "com.microsoft.windows.copilotkeyprovider",
    firewall_rules: [{ exe: "app/ChatGPT.exe", direction: "in", protocol: "TCP", ports: [[1455, 1455], [1457, 1457]] }, { exe: "app/resources/codex.exe", direction: "in", protocol: "TCP", ports: [[1455, 1455], [1457, 1457], [3128, 3159], [8081, 8112]] }],
    write_virtualization_excluded: { directories: ["%LOCALAPPDATA%\\OpenAI"], registry_keys: ["HKCU\\Software\\Google\\Chrome\\NativeMessagingHosts"] },
  },
  asar_inventory: { archives: ["app.asar", "webview.asar"], entries: inv.entries.length, files: files.length, directories: inv.entries.filter((e) => e.d).length, bytes: files.reduce((s, e) => s + e.s, 0), by_archive: ["app.asar", "webview.asar"].map((a) => ({ archive: a, files: files.filter((e) => e.a === a).length, bytes: files.filter((e) => e.a === a).reduce((s, e) => s + e.s, 0) })), by_extension: [...byExt].sort((a, b) => b[1].bytes - a[1].bytes).map(([ext, v]) => ({ ext, files: v.files, bytes: v.bytes })) },
  renderer: { bundler: "rspack", module_format: "export const __rspack_esm_ids=[id];export const __webpack_modules__={...}", entry_chunks: chunkMap.entry_chunks.map((f) => ({ path: "webview/assets/" + f, bytes: files.find((e) => e.p === "webview/assets/" + f)?.s ?? null })), async_js_chunk_ids: Object.keys(chunkMap.js).length, async_css_chunk_ids: Object.keys(chunkMap.css).length, missing_mapped_js_files: 0, async_files: asyncJs.length, async_bytes: asyncJs.reduce((s, e) => s + e.s, 0), async_css_files: asyncCss.length, async_css_bytes: asyncCss.reduce((s, e) => s + e.s, 0), locales_gzip_files: files.filter((e) => e.x === ".codex-gzip").length, locales_gzip_bytes: files.filter((e) => e.x === ".codex-gzip").reduce((s, e) => s + e.s, 0), primary_runtime_preload_chunk: "webview/assets/async/448563.36528c8104.js" },
  bundled_resources: { cua_node: { files: 2164, bytes: 244148754 }, plugins: { files: 314, bytes: 16926727, names: ["browser", "chrome", "codex-app-tools", "computer-use", "deep-research", "latex", "plan", "unified-computer-use", "visualize"] }, skills: { files: 40, bytes: 299987 }, tectonic: { files: 4, bytes: 46734 }, native: { files: 8, bytes: 6720896 }, accessibility: { files: 1, bytes: 2375 }, artifact_template_picker: { present: true, files: 2, bytes: 41736 }, app_asar_unpacked: { files: 8, bytes: 11578752 }, default_app: { files: 7, bytes: 101629 }, plugin_signatures: { files: 28, bytes: 8465564 } },
  extraction: { output_dir: OUT, plan: "code/_plan/plan-261209.json", tool_map: "code/tools/README.md（26.1209 脚本以 *-261209.mjs 结尾）", modules: modIdx.modules.map((m) => ({ module: m.module, files: m.files, raw_bytes: m.raw_bytes, formatted_bytes: m.formatted_bytes })), totals: modIdx.totals },
  history: [],
  evidence_scope: { static_asar_and_manifest: true, static_shared_bundle_search: true, static_unpacked_js_review: true, repository_source_comparison: "not re-verified for 26.1209", runtime_instrumentation: false, credentials_read: false, user_content_read: false, sqlite_or_settings_dat_read: false, native_install_modified: false },
};
const old = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
manifest.history = [{ msix_version: MSIX_VERSION, app_version: APP_VERSION, build: BUILD_NUMBER, collected_at: "2026-12-14", inventory: "inventories/inventory-261209.json", scope: "全量双 asar 清单、21 模块 300 代表文件、63,095 条 i18n、设置/命令/IPC/协议方法/路由注册表；app.asar/webview.asar 拆分与 PrimaryRuntime 框架包专项" }, ...(old.history ?? [])];
fs.writeFileSync("manifest.json", JSON.stringify(manifest, null, 1));
console.log("wrote manifest.json", manifest.asar_inventory.entries, "entries", JSON.stringify(manifest.renderer));
console.log(JSON.stringify(manifest.files));
