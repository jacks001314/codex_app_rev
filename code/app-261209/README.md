# Codex 26.1209 全量快照代码

> 来源：本机 MSIX `OpenAI.Codex 26.1209.2433.0`（应用版本 `26.1209.21633`，build `38623`），
> 只读抽取自 **两个档案**：`app\resources\app.asar`（27,378,501 B，主进程）与
> `app\resources\webview.asar`（436,625,240 B，渲染层）。采集日 2026-12-14。
> 生产包不含 sourcemap；以下所有函数/变量名均已被压缩，README 与文档中的语义化名称不是原始名。

## 1. 这一版和 26.1117 的关系

仍是 **Rspack**，chunk 命名与 runtime 映射规则不变，但**档案拓扑变了**：

- 渲染层整体搬到 `webview.asar`，主进程（`.vite/build/*.js`、`preload.js`、worker、
  原生宿主脚本）仍在 `app.asar`；
- `webview/index.html` 加载 **5 个入口 chunk**（`883398`、`203305`、`421959`、`356023`、`348410`），
  26.1117 是 6 个（`762515`、`727403` 消失，`421959` 新增）；
- 异步 chunk 仍是 `webview/assets/async/<id>.<hash>.js`，**9,397 个 JS id / 1,655 个 CSS id**，
  映射缺失 **0**（26.1117 缺 1）；
- 语言包仍是 `webview/assets/locales/*.json.codex-gzip`（67 个 / 42.6 MiB）；
  另有 785 个 `learning-block/*.json.codex-gzip`（1.4 MiB）与 67 个 locale 共享 `.codex-gzip` 扩展名。

本版仍按 **i18n 命名空间**聚类；数字 chunk id 每周重排，**不要用 chunk id 做跨版本 diff**。
全量 async 条目（9,446 个 / 236,739,839 B）没有入库。

## 2. 模块与体积

| 模块 | 文件 | raw MiB | formatted MiB |
| --- | ---: | ---: | ---: |
| main-process | 59 | 17.22 | 24.88 |
| settings | 32 | 8.47 | 13.38 |
| learning | 17 | 7.61 | 10.18 |
| chatgpt-surfaces | 45 | 6.58 | 10.71 |
| business | 20 | 4.75 | 8.16 |
| spaces | 15 | 4.31 | 6.18 |
| conversation | 19 | 3.65 | 6.63 |
| enterprise-trust | 14 | 2.58 | 4.17 |
| editors | 9 | 1.78 | 3.00 |
| app-shell | 14 | 1.38 | 2.21 |
| workspace-agents | 9 | 1.28 | 2.21 |
| plugins | 13 | 1.11 | 2.09 |
| composer | 11 | 1.10 | 2.04 |
| dot | 14 | 0.98 | 1.85 |
| left-nav | 12 | 1.19 | 2.23 |
| profile | 8 | 0.78 | 1.41 |
| image-editing | 8 | 0.76 | 1.43 |
| misc | 11 | 0.60 | 1.10 |
| writing | 6 | 0.42 | 0.81 |
| mobile | 1 | 0.14 | 0.23 |
| voice | 5 | 0.11 | 0.23 |
| codex-micro | 2 | 0.11 | 0.17 |

合计 **344 个文件 / 22 个模块 / raw 66.89 MiB / formatted 105.29 MiB**
（含主进程 59 个 `.vite/build/*.js`、app-shell 的 5 个入口 chunk，其余为 async webview chunk）。
逐模块精确值见 `_MODULE_INDEX.json`。

本版新增模块：

- **`dot`**（14 个文件 / 0.98 MiB）：`sharedDot.*`、`teamDots.*`、`dotHub.*`、`multiDotSidebar.*`
  的 Dot 目录、连接、资料、设备与共享面。26.1117 里这些命名空间散落在 `profile` / `misc` /
  `enterprise-trust` 中，本版集中成模块。

每个模块目录包含：

- `README.md`：文件清单、文案命名空间分布与保留下来的 `description` 节选（由
  `mod-readme-261209.mjs` 生成）；
- `_INDEX.json`：`archive_path`、`archive`（`app.asar` / `webview.asar`）、原始大小、sha256、
  格式化器、选中原因、消息数；
- `_CATALOG.json`：该模块的 i18n 消息、props、import 与字面量统计
  （字面量明细在 `.work/261209/literals/*.json`，不入库）；
- 注册表：`settings/_SETTINGS_MAP.json`、`settings/_SETTINGS_CHUNKS.json`、
  `app-shell/_ROUTES.json`、`main-process/_COMMAND_TABLE.json`、
  `main-process/_IPC_CHANNELS.json`、`main-process/_APP_SERVER_METHODS.json`。

## 3. 全局文案

`_catalog/i18n-messages.json` 是本版全量英文文案目录（来自双档案全量扫描）：

| 指标 | 26.1117 | 26.1209 |
| --- | ---: | ---: |
| 消息条数 | 59,872 | **63,095** |
| 分组数 | 8,462 | **8,865** |
| 扫描文件 | 9,599 JS / 206.5 MiB | **9,470 JS / 227.7 MiB** |
| 带 `description` | 3,508 | **3,783** |

新增 4,742、移除 1,519、同 id 改写 170。新增集中在
`workspaceAgents.convertToDot`(206)、`codex.dashboard`(150)、`businessProfiles.adAccounts`(109)、
`settings.chatGpt`(82)、`pages.dashboard`(69)、`codex.space`(64)、`rosalind.labWorkspace`(64)、
`orbit.meetings`(57)、`plugins.accountingSetup`(52)、`sharedDot.connections`(52)、
`workspaceOwnerOnboarding.shortcut`(52)、`classroom.tutor/studio/home`(124)、`scheduled.directory`(46)。

> 生产构建仍裁剪描述，但**新功能恰恰保留了描述**：`codex.dashboard` 134/150、
> `workspace-members-groups-roles.invite` 40/40。对旧功能要引用开发者意图，仍需回溯
> `code/app-261117/_catalog/i18n-messages.json` 或更早目录并标注版本（B）。

### 3.1 已知的数据质量边界

1. `_COMMAND_TABLE.json` 的 `default_keybindings` 是启发式抓取（"id 之后 1800 字符内的
   `key:"…"`"），模板族（`focusTab1`–`focusTab9`）会串到相邻命令的键位。**不要直接引用**，
   要引用请回原文（例如 `main-process/build/early-bootstrap-868-*.js` 里的
   `platformDefaultKeybindings`）。
2. `_APP_SERVER_METHODS.json` 只区分"方法名字符串与出现文件"，`kind` 字段由命名后缀推断（C）。
3. `_ROUTES.json` 的 `files` 是"该路由字符串出现在哪些 chunk"，不等于组件归属（C）。
4. 本版 10 个新功能 chunk 在按命名空间打分时曾被模块配额截断，已通过上调配额补抽；
   如果换目标版本重跑，先跑 `affected.mjs` 核对"计划内 vs 磁盘上"的差集。

## 4. 未入库内容

- 其余约 9,100 个 async chunk（locale、vendor、可视化、媒体、learning-block 数据）；
- 694 个 async CSS（18.4 MiB）、800 个 png、71 个 webp、36 个 wasm；
- 42 个 `.dict`（6.2 MiB）、13 个 `.glb`（7.6 MiB）、`orbit-character-*` 运行时与贴图；
- `node_modules/` 与原生 `.node`；
- 共享大 chunk（本版最大 `925098.35be929f0b.js`，1.85 MB，已在 `settings/`）之外的巨型 bundle
  只做了定向检索。

## 5. 重新生成

工具快照见 [`../tools/README.md`](../tools/README.md)（26.1209 脚本以 `*-261209.mjs` 结尾，
读取库是 `reader-261209.mjs`，同时打开两个档案）。核心步骤：

```powershell
$R = "C:\Program Files\WindowsApps\OpenAI.Codex_26.1209.2433.0_x64__2p2nqsd0c76g0"

# 1. 双 asar 全量清单（diff 基线）
node ..\tools\inventory-261209.mjs ..\..\inventories\inventory-261209.json

# 2. Rspack chunk 表 + 全量 i18n + 聚类
node ..\tools\chunkmap-261209.mjs
node ..\tools\scan-messages-261209.mjs
node ..\tools\cluster-261209.mjs

# 3. 计划与抽取（Prettier <=800 KB，其余 lightformat）
node ..\tools\plan-261209.mjs
node ..\tools\plan-fixups-261209.mjs       # 补设置四张表 / 入口 / 文档证据 chunk + 去跨模块重复
node ..\tools\extract-plan-261209.mjs ..\..\.work\261209\extract-plan.json
node ..\tools\reindex-261209.mjs           # 重算 _MODULE_INDEX.json（只抽部分模块时必须跑）

# 4. 注册表
node ..\tools\settings-map-261209.mjs
node ..\tools\settings-chunks-261209.mjs
node ..\tools\commands-261209.mjs
node ..\tools\ipc-channels-261209.mjs
node ..\tools\methods-261209.mjs
node ..\tools\routes-261209.mjs
node ..\tools\manifest-261209.mjs

# 5. 每模块 _CATALOG.json 与 README
node ..\tools\catalog.mjs <module> <module>\_CATALOG.json --literals-out ..\..\.work\261209\literals\<module>.json
node ..\tools\mod-readme-261209.mjs
```

`extract-plan-261209.mjs` 对模块目录只删除"不在当前计划内"的 `.js/.css`，
保留 `README.md` / `_INDEX.json` / `_CATALOG.json` / `_*_MAP.json`。
`reindex-261209.mjs` 用于"只抽部分模块"之后重算总量，避免 `_MODULE_INDEX.json` 变成局部统计。

## 6. 边界

> 本次只读安装目录，未写入 `C:\Program Files\WindowsApps`，未读取
> `auth.json`、`settings.dat`、任何 `.sqlite`、日志正文或会话缓存。
> 未做运行时插桩；文档中的"可见"是代码判定条件，不等于当前账号一定可见。
