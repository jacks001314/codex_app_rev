# Codex 26.1209 版本差异（相对 26.1117）

> 采集：2026-12-14，本机 MSIX `OpenAI.Codex 26.1209.2433.0`（应用版本 `26.1209.21633`，build `38623`，
> Chromium `159.0.8154.59`，Owl runtime 归档 sha256 `dad9fa5c…`，
> PrimaryRuntime `OpenAI.CodexPrimaryRuntime.v26-1209-1414-0`，Node `24.24.0-cua.1` / Python `3.12.16`）。
> 安装根：`C:\Program Files\WindowsApps\OpenAI.Codex_26.1209.2433.0_x64__2p2nqsd0c76g0`。
> 证据分级：**A** = 安装包直接证据（chunk / 字面量 / i18n 描述符 / 静态逻辑）；
> **B** = 仓库内源码或上一版基线；**C** = 由命名、路由与状态组合推断，未做运行时验证。
> 单位约定：asar / 二进制体积用**十进制 MB**（与 `AppxManifest`、`manifest.json` 口径一致）；清单与资源统计用 **MiB（字节 / 1,048,576）**，与 26.1117 版同类表格可直接比。

## 1. 结论摘要

这一版的主线不是"再多几个页面"，而是**把渲染层从主包里拆出去，并在拆出来的同时扩张了 Dot / Orbit
这一层的产品面**：

- **asar 一分为二**：`app/resources/app.asar` 只剩 **27,378,501 B（主进程）**，
  渲染层整体搬到新档案 `app/resources/webview.asar`（**436,625,240 B**）。两档合计
  464.0 MB，比 26.1117 的 443.8 MB **+4.6%**（A）。这是本仓库自 26.903 起第一次改动档案拓扑，
  后续所有读取工具都必须同时打开两个档案（`code/tools/reader-261209.mjs`）。
- **渲染入口从 6 个减到 5 个**；宿主文档（`webview/index.html`）的 CSP 允许
  `codepen.io`、Google Docs/Drive、`embed.apple-mapkit.com`（`frame-src`）与
  `learn.chatgpt.com`（`connect-src`）等外链域（A：当前文件；相对 26.1117 是否为新增
  无法复核，旧包已被替换，记 C）。
- **新增资源类型**：42 个 hunspell 风格 `.dict` 拼写词典（6.2 MiB）、13 个 `.glb` 3D 图标
  （`business-upgrade/v1/*`，含 `security/dot_alfred.glb`）、2 份 PDF 附录（trusted-access
  AWS onboarding v2/v3）；同时 `.wasm` 从 37.6 MiB 降到 20.9 MiB（A）。
- **i18n 大幅扩张**：消息 59,872 → **63,095**（+3,223），分组 8,462 → **8,865**，
  新增 4,742 / 删除 1,519。新增最集中的四块是 **Dashboard（数据看板）**、
  **Dot/Orbit 体系**、**Business Profile 广告账户**、**Classroom 教学工具**（A）。
- **Dashboard 是这一版最完整的新表面**：150 条 `codex.dashboard.*` 里 **134 条保留了
  `description`**，能直接读出设计意图——连接器数据源（Trino / Spark / Rockset / BigQuery /
  Databricks / Snowflake / Statsig StatQL）、查询检查器（Sources / Queries / Tables /
  Functions）、血缘（lineage）、发布快照、按查看者权限刷新（A）。
- **Dot 从"个人助手"扩成"可分组、可共享、可自动化"的对象**：`workspaceAgents.convertToDot`
  206 条（把工作区 Agent 转成 Dot 的完整向导）、`teamDots.directory`、`dotHub.activity`、
  `dotIsland.automationEditor`、`sharedDot.connections/profile/setup`，命令
  `toggleOmniDot`（`CmdOrCtrl+Alt+.`）与 `openOrbit.dot`（`CmdOrCtrl+.`）（A）。
- **命令/协议小幅增删**：命令 159 → **171**（新增 `focusTab1`–`focusTab9`、`toggleOmniDot`、
  `toggleChatFocus`、`newPrivatePage`、`page.editSheetLink`、`composer.openEnvironmentPicker`）；
  IPC 频道 30 → **18**；app-server 方法 191 → **194**；路由字符串 177 → **184**（A）。
- **收缩**：Cloud Environments（设置 slug、导航组、58 条文案、4 条路由）整体移除，
  `/mission-control`、`/settings/connections/ssh`、`inbox.automations`（45 条）消失（A）。

## 2. 包与清单

| 指标 | 26.1117 | 26.1209 | 变化 |
| --- | ---: | ---: | ---: |
| MSIX / 应用版本 | `26.1117.4957.0` / `26.1117.41037` | **`26.1209.2433.0` / `26.1209.21633`** | — |
| build / Chromium | `29803` / `158.0.8127.37` | **`38623` / `159.0.8154.59`** | — |
| `app.asar` | 443,800,006 B | **27,378,501 B** | −93.8%（拆包） |
| `webview.asar` | — | **436,625,240 B** | 新增 |
| 两档 asar 合计 | 443,800,006 B | **464,003,741 B** | **+4.6%** |
| asar 条目 / 文件 / 目录 | 15,862 / 15,520 / 342 | **16,007 / 15,654 / 353** | +145 条目 / +134 文件 |
| 清单文件总字节 | 454,135,151 B | **472,471,556 B** | +4.0% |
| `.js` | 9,849 / 225.6 MiB | **9,737 / 246.3 MiB** | +9.2% |
| `.css` | 602 / 14.0 MiB | **697 / 20.1 MiB** | **+43%** |
| `.codex-gzip` | 68 / 35.2 MiB | **852 / 44.1 MiB** | +784 |
| `.json` | 1,026 / 21.6 MiB | **241 / 9.8 MiB** | −55% |
| `.wasm` | 38 / 37.6 MiB | **36 / 20.9 MiB** | −44% |
| `.png` | 784 / 42.1 MiB | 800 / 37.4 MiB | −11% |
| `.webp` | 53 / 15.4 MiB | 71 / 14.9 MiB | 持平 |
| `.dict` | 0 | **42 / 6.2 MiB** | 新增 |
| `.glb` | 0 | **13 / 7.6 MiB** | 新增 |
| async JS 文件 / 字节 | 9,577 / 213,664,813 B | **9,446 / 236,739,839 B** | +10.8% |
| async CSS 文件 | 600 / 14.7 MiB | **694 / 18.4 MiB** | +25% |

证据：`inventories/inventory-261209.json`、`manifest.json`、`code/app-261209/_MODULE_INDEX.json`。

### 2.1 渲染层独立成包

`manifest.json` 的 `packaging` 段记录了新拓扑（A）：

- `app\resources\app.asar`：主进程（`.vite/build/*`、`preload.js`、各 worker、原生宿主脚本）；
- `app\resources\webview.asar`：整个渲染层（`webview/index.html` + `webview/assets/**`）。

对后续采集的直接影响：

1. `inventory.mjs` 必须遍历两个档案（`inventory-261209.json` 的每条记录带 `a` 字段标注来源档案）；
2. 任何"按 asar 内部路径读文件"的脚本都要先判前缀（`webview/…` → `webview.asar`）；
3. 跨版本比体积时不能只比 `app.asar`，否则会把 93.8% 的"瘦身"误读成真实缩减。

### 2.2 渲染入口

`webview/index.html` 现在按序加载 **5 个入口 chunk**（A，`manifest.json` → `renderer`）：

| chunk | 字节 | 26.1117 对应 |
| --- | ---: | --- |
| `883398.12d9a6e686.js` | 7,112 | 同 id（7,112） |
| `203305.36534d55d5.js` | 757 | 同 id（757） |
| `421959.568eeacded.js` | 18,793 | 新 |
| `356023.a9d41b2fa6.js` | 96,905 | 同 id（86,592） |
| `348410.b9b1b0bef0.js` | 283,725 | 同 id（283,386，Rspack runtime） |

消失的两个入口是 `762515.d5670636b1.js`（20,318）与 `727403.b9dd20a8a9.js`（8,201，均在
`code/app-261117/app-shell/entry/`；之前判为
React 侧入口）；`421959` 是新的桥接入口。async 侧：**9,397 个 JS id / 1,655 个 CSS id**，
映射目标缺失 **0**（26.1117 缺 1 个），说明本版产物的 runtime 映射是自洽的。

### 2.3 资源结构变化

- **语言包**：`webview/assets/locales/*.json.codex-gzip`，**67 个 / 42.6 MiB**（26.1117：68 / 35.2）。
  机制没变，单片变大，语言数少 1。
- **Learning 内容包**：`webview/assets/learning-block/*.json.codex-gzip`，**785 个 / 1.4 MiB**
  改为 gzip 打包——`.codex-gzip` 从 68 涨到 852 的主因，不是新语言。
- **拼写词典**：`webview/assets/<lang>.<hash>.dict` 42 个（`en` 最大 1.56 MB）。文件形态与
  Electron/Hunspell 词典一致（C：未验证加载路径）。
- **3D 图标**：`webview/assets/business-upgrade/v1/*.glb` 13 个（bar-chart / briefcase / chat /
  csv / file / folder / image / pdf / spreadsheet / paperclip / `security/dot_alfred.glb`），
  指向"Business 升级"引导页与 Dot 助手的 3D 素材（A：路径与文件名）。
- **PDF**：`trusted-access/aws-onboarding-2026-11-v{2,3}/trusted-access-for-cyber-participant-addendum.pdf`。
- **CSS 明显增加**：async CSS 600 → 694 个（14.7 → 18.4 MiB），与 Dot/Dashboard/Classroom 新增
  页面数量一致（A）。

## 3. i18n diff

| 指标 | 26.1117 | 26.1209 |
| --- | ---: | ---: |
| 消息条数 | 59,872 | **63,095** |
| 分组数 | 8,462 | **8,865** |
| 带 `description` | 3,508 | **3,783** |
| 扫描 JS | 9,599 / 206.5 MiB | **9,470 / 227.7 MiB** |

| 变更 | 数量 |
| --- | ---: |
| 新增 id | **4,742** |
| 删除 id | **1,519** |
| 同 id 文案改写 | **170** |
| 描述新增 / 删除 / 改写 | 78 / 28 / 6 |

描述保留率仍低（3,783 / 63,095 ≈ 6%），但**新功能恰恰是保留描述的那部分**：`codex.dashboard`
134/150、`workspace-members-groups-roles.invite` 40/40。diff 全量明细在
`.work/261209/i18n-diff.json`（`added_detail` 含 `files`，可直接定位承载 chunk）。

新增最多的组（A）：

| 组 | 新增 | 承载 chunk（`code/app-261209/…`） |
| --- | ---: | --- |
| `workspaceAgents.convertToDot` | 206 | `workspace-agents/925665.c0415bd6fe.js`(205) |
| `codex.dashboard` | 150 | `chatgpt-surfaces/460101.0b3305ed01.js`(135)、`652320.b506ec544c.js`(96)、`857687.3a396587d9.js`(37) |
| `businessProfiles.adAccounts` | 109 | `business/727146.fa6a22791a.js`(101) |
| `settings.chatGpt` | 82 | `settings/186224.25b6f31ecb.js`(40)、`961101.d68d0658d6.js`(32)、`905476.459162c504.js`(19) |
| `pages.dashboard` | 69 | `spaces/509706.8856b8c286.js`(30)、`chatgpt-surfaces/857687…`(7) |
| `codex.space` | 64 | `spaces/141673`、`885939`、`372292` |
| `rosalind.labWorkspace` | 64 | `enterprise-trust/977514.1a7dcb779b.js`(64) |
| `orbit.meetings` | 57 | `chatgpt-surfaces/281997.7e75422b5c.js`(42) |
| `plugins.accountingSetup` | 52 | `plugins/96707.ddb245f1d4.js`(50) |
| `sharedDot.connections` | 52 | `dot/219082.00bc6f8e1c.js`(49)、`644462.6de6485b87.js`(48) |
| `workspaceOwnerOnboarding.shortcut` | 52 | `workspace-agents/381094.d1e25b2b52.js`(52) |
| `businessProfiles.feeds` | 49 | `business/*`（Feed 字段/格式） |
| `orbit.activity` | 49 | `chatgpt-surfaces/804597.a5701726c3.js`(56 含 dotIsland) |
| `classroom.tutor` | 47 | `chatgpt-surfaces/358614.257367f1dc.js`(45) |
| `scheduled.directory` | 46 | `chatgpt-surfaces/96680.129589feaf.js`(44) |
| `businessProfiles.claim` | 45 | `business/962824.1c6aa2fb04.js`(43) |
| `pages.visualization` | 45 | `spaces/*`（可视化块艺术素材名） |
| `classroom.studio` | 43 | `chatgpt-surfaces/517779`、`602903`、`773459`、`599400` |
| `plugins.personal-template` / `plugins.report` | 42 / 42 | `plugins/*` |
| `businessProfiles.workspaceLink` / `workspaceTransfer` | 40 / 27 | `business/*` |
| `workspace-members-groups-roles.invite` | 40 | `misc/217199.0e56d54041.js`(40，全部带描述) |
| `orbit.additionalCreation` / `email` / `slack` / `messaging` | 39 / 38 / 37 / 36 | `chatgpt-surfaces/712278`、`plugins/*`、`dot/*` |
| `classroom.home` | 34 | `chatgpt-surfaces/*` |
| `images.discover` | 32 | `image-editing/639724.f67b5b14a5.js` 等 |
| `settings.keyboardShortcuts` | 30 | `settings/323384.4bf0868370.js`(27) |

删除最多的组（A）：`codex.space` 122、`settings.chatGpt` 62、`settings.cloudEnvironments` 58、
`businessProfiles.location` 51、`settings.general` 50、`inbox.automations` 45、
`workspace-plugins.mcp-template-setup` 38、`restricted.aeon` 34、`settings.userRules` 34、
`orbit.feedback` 23、`automations.scheduled` 22、`codex.pages` 22、`electron.onboarding` 22。

> `codex.space`（+64/−122）与 `settings.chatGpt`（+82/−62）同时大进大出，是同族 id 的重命名迁移，
> 不是功能删除；判断"删了什么"要看**组内是否整体消失**（如 `settings.cloudEnvironments`、
> `inbox.automations`），单看条数会误判（C：未逐条配对重命名）。

## 4. 新增功能（A 级证据）

以下"可见性"均指**代码里存在入口/文案/路由**，不等于当前账号一定可见（feature flag 与账号态未验证，C）。

### 4.1 Dashboard：连接器数据看板（本版最完整的新表面）

`codex.dashboard.*` 150 条里 134 条带 `description`，`pages.dashboard.*` 69 条是它在 Page 里的
落地壳。核心 chunk：`chatgpt-surfaces/460101.0b3305ed01.js`(1.36 MB)、`652320.b506ec544c.js`、
`857687.3a396587d9.js`，Page 侧 `spaces/509706.8856b8c286.js`。

- **数据源是插件连接器动作**：`460101` 里有一张白名单常量，涵盖
  `kepler_submit_trino_query`、`kepler_submit_oai_spark_query`、`kepler_submit_rockset_query`、
  `kepler_submit_shared_rockset_query`、`kepler_submit_statsig_query`、`bigquery_execute_sql_readonly`、
  `bigquery_run_query`、`databricks_execute_sql_statement`、`databricks_run_query`、
  `snowflake_execute_sql_statement`（A）。查询文本按 `sql` / `statql` / `plaintext` 分类呈现
  （`querySqlTab` / `queryStatqlTab` / `queryTextTab`）。
- **检查器四页**：Sources / Queries / Tables / Functions；每个 source 有 ready / unavailable /
  waiting / stopped 状态与"Refresh for me"（用查看者自己的连接跑单条查询）。
- **失败语义写得很细**：`sourceRequestFailure` 区分 preparation/retrieval 阶段与
  invalidRequest/connection/access/notFound/rateLimit/timeout/service；`sourceResultTooLarge`
  给出 KiB 上限；`sheetFormulaResultUnavailable`、`sourceReturnedText`（"Chart data requires JSON"）。
- **权限模型分层**：连接器权限（`connectorPermissionMissing` / `connectorReconnectRequired`）、
  工作区策略（`workspacePolicyBlocked` / `workspaceApprovalRequired` / `workspacePolicyUnsupported`）、
  宿主能力（`hostPermissionsUnavailable`）、浏览器只读（`readOnlyActionRequired`）。
- **Kepler 提交可恢复**：`keplerExecutionAccepted` / `recoverKeplerSubmission` /
  `recoverKeplerExecution` / `submissionNeedsRecovery`——提交后不能重复起查询，只能拿
  submission/execution id 去 Kepler 查。
- **版本与分享**：`versions.restore.*`（恢复布局与数据源）、`sharedSnapshotCaptured` /
  `sharedSnapshotUpdated`（发布快照带捕获时间）、`scheduleUpdatesInChat`（转成定时任务）。

> 结论：Dashboard 不是"图表页"，而是**把插件连接器当数据仓库客户端**的页面类型：
> 查询由作者声明、结果按查看者权限取、失败与配额都显式呈现（A：文案与白名单；C：具体权限检查调用顺序）。

### 4.2 Dot / Orbit：从个人助手扩成组织级对象

`workspaceAgents.convertToDot` 206 条几乎无描述，但向导结构可读（A）：

- 逐应用选择账号与权限（`chooseAccount` / `chooseAppAccess` / `adminPermissions` /
  `appsCount`="{selected} of {total}"），可"稍后在 {dot} settings 里选"（`chooseAccountLater`）；
- 转换前检查文件与状态（`checkingFiles` / `checkingStatus`），失败可返回上一步。

其余 Dot 面（A）：

| 面 | 证据 |
| --- | --- |
| 团队 Dot 目录 | `dot/384827.3a88b9c997.js`：`teamDots.directory.*`（Dots/Activity 两个 tab、Draft、"No team dots yet"） |
| Dot 活动流 | `dot/693120.7d9585f564.js`：`dotHub.activity.*`（评论、过滤、清空、按标签筛选） |
| Dot 岛（悬浮入口） | `chatgpt-surfaces/804597.a5701726c3.js`：`dotIsland.*` 含 `automationEditor`（Slack 监控指令、频率、每月几号） |
| 共享 Dot 连接 | `dot/219082`、`644462`、`493294`、`735794`：`sharedDot.connections/connectionRequest/creation/workspaceDraft`，区分 "Dot-owned connection" 与账号直连 |
| 共享 Dot 资料 | `dot/105176`、`687929`、`486317`：`sharedDot.profile/devices/sharing`（含 restricted.aeon 混合） |
| 命令 | `toggleOmniDot`（"Toggle Omni Dot"，`CmdOrCtrl+Alt+.`）、`openOrbit.dot`（`CmdOrCtrl+.`）、`deleteOrbit`（"Delete {dot}"） |

Orbit 侧（A）：

- **Meetings**：`chatgpt-surfaces/281997`——今日议程、all-day、"Refresh your calendar to invite this Dot"、
  `meetings.dotBackup`。
- **Email**：`chatgpt-surfaces/712278`——最近邮件、联系人卡片、签名保存失败态、`restricted.aeon` 混合。
- **Messaging / Activity**：`chatgpt-surfaces/804597`、`dot/*`——活动可回复（`composer.replyingTo`）、
  附件（Site / Goal / Automation / Chat 四类 threadKind）、自动化"条件满足时运行"（`watchCondition`）。
- **Slack**：`plugins/*`——工作区选择、管理员封禁后的降级文案、频道读取授权、handle 不可用。
- **创建向导**：`orbit.additionalCreation` 39 条（头像、访问范围、"Add to a team"、可用插件）。

> `bazaar.*`（`business/991618.2f8e0b7bf7.js`）是**广告个性化同意弹窗**：
> `title="Make ads relevant for you"`、`oneStep.conversationsPrivate="Your conversations are never shared with advertisers."`
> 与 `data-privacy` 组里的 `ads-controls` 设置对应（A）。

### 4.3 Business Profile：广告账户、认领与工作区迁移

- **广告账户接入重写**：`businessProfiles.adAccounts` 109 条，集中在
  `business/727146.fa6a22791a.js`(101)。新增"把广告账户管理员提升为 Business Profile 管理员"
  （`adminAccess.secondaryTitle`、组织内外差异化说明）、"连接前先清空该账户在 Ads Manager 里已有的
  agent"（`clearSecondaryAgent`）、Campaign 与 Agent 发布的联动失败态（`campaigns.publishFailed`）。
- **商家认领（claim）**：`businessProfiles.claim` 45 条（`business/962824.1c6aa2fb04.js`）——
  网站验证支持 **DNS TXT 记录**与**根目录验证文件**两种方式，并生成可直接转发给建站人员的中英文案
  （`website.developer.dnsMessage` / `fileMessage` 内含变量插值）。
- **工作区迁移**：`businessProfiles.workspaceTransfer` 27 条（`business/478137.81e0df0f7c.js`）——
  跨组织迁移时"目标组织接管所有权、他人可能失去访问"、管理员名额不足时的处理路径。

### 4.4 Classroom：讲师工具化

| 面 | 证据 | 要点 |
| --- | --- | --- |
| Tutor | `chatgpt-surfaces/358614.257367f1dc.js`（45 条） | 把某个版本**指派给学生**；指派后只影响新会话，既有会话保持旧版本；lesson Page 不共享 |
| Studio | `chatgpt-surfaces/517779`、`602903`、`773459`、`599400`（38+38+35+31） | "Create tool" 工具创建、访问范围（can edit）、课程素材源不可用态 |
| Home | `chatgpt-surfaces/*`（34 条） | 学生/教师两种空态、按 audience（students/instructors/everyone）过滤 |
| 路由 | `app-shell/_ROUTES.json` | 新增 `/classes/tools/new`、`/classes/:courseId/offerings/:offeringId/tools/new`、`/classes/tutors/:tutorId/author` |

### 4.5 定时任务目录

`scheduled.directory` 46 条（`chatgpt-surfaces/96680.129589feaf.js`）把零散的"自动化"收成一个
**带日历视图的目录**：`calendarView`、`calendar.daypart`（morning/afternoon/evening/night）、
`creator.dot` / `creator.teams`（区分个人 Dot 与团队创建）、`copyInstructions`。
路由新增 `/scheduled`、`/scheduled/:automationId`、`/scheduled/automation/:automationId`；
同时 `inbox.automations`（45 条）与 `automations.scheduled`（22 条）从文案里消失（A）。

### 4.6 插件：会计连接、个人模板、评价

- **会计应用接入**：`plugins.accountingSetup` 52 条（`plugins/96707.ddb245f1d4.js`）——
  QuickBooks（"Invoices, payments, and balances"）、Xero（"Bank transactions and invoices"）、
  NetSuite（"Transactions and account balances"），可选择"不连接继续"。
- **个人模板**：`plugins.personal-template` 42 条——OAuth 凭证手工录入（Client ID /
  Client secret / Callback URL）、连接自检。
- **插件评价**：`plugins.report` 42 条（`plugins/757719.831bea6b73.js`）——"hard to use" /
  "didn't like" 两类反馈分支、附加细节、部分情况走外部表单（`externalForm`）。
- 插件目录新增视图：路由 `/plugins?directoryTab=personal`（个人插件）。

### 4.7 设置、命令与键盘

- **设置页**：`accessibility` 加入 `app` 组（9 → 10），`native-companion` 加入 `integrations`
  组（13 → 14）；`coding` 组从 11 项缩到 8 项（去掉 `cloud-settings`、`cloud-environments`、
  `environments`）；`passwords` slug 与 `/settings/passwords` 路由（A）。
- **键盘**：`focusTab1`–`focusTab9`（"Focus tab 1..9"，macOS `Ctrl+N` / 其他平台 `Alt+N`，
  来自 `early-bootstrap-868-*.js` 的 `platformDefaultKeybindings`）；`settings.keyboardShortcuts`
  新增"Go to chat 1–9"分组说明与"Hide individual shortcuts"自定义入口；听写新增
  "Hold to dictate / Tap to dictate" 两种模式与多行发送提示（A）。
- **聊天焦点**：`toggleChatFocus`（"Switch chat focus"，macOS `Ctrl+/`，`requiredAccess: codexOrWork`）。

> ⚠️ `_COMMAND_TABLE.json` 的 `default_keybindings` 字段是按"id 之后 1800 字符内出现的 `key:"…"`"
> 启发式抓取的，对模板族（`focusTab1..9`）会把相邻命令的键位混进来。**该字段不可当作事实引用**，
> 要用就必须回原文核（本次已用 `early-bootstrap-868-*.js` 原文复核上表）。

### 4.8 其它增量

- **图片灵感流**：`images.discover` 32 条（`image-editing/639724.f67b5b14a5.js` 等）——
  收藏、点赞、"Create in this style"、空态。
- **Library**：路由 `/library?tab=all`（`left-nav/916431.4080bc2487.js`）与
  `/library/*`、`/library/file/:libraryFileId`、`/library/share/*` 同时存在（A）。
- **后端接口**：新增 `/backend-api/learning/courses`、`/backend-api/music/play`、
  `/backend-api/aip/ledger/tax_documents/`（A：字符串证据，用途为 C 级推断）。
- **工作区邀请**：`workspace-members-groups-roles.invite` 40 条**全带描述**（`misc/217199.0e56d54041.js`）——
  CSV 批量邀请（25 MB 上限、跳过非法行、行数上限）、域名允许列表、重复/非法邮箱校验、
  "Buy seats if needed" 自动购座与预计金额（含"不含税/含税"差异）。
- **Rosalind（实验室）**：`rosalind.labWorkspace` 64 条（`enterprise-trust/977514.1a7dcb779b.js`）——
  申请通过、"Where will your lab use Rosalind?"、月/年计费、结算失败。
- **企业主入门**：`workspaceOwnerOnboarding.shortcut` 52 条（`workspace-agents/381094.d1e25b2b52.js`）——
  "Welcome to ChatGPT for Business"、按职位问公司名、连接工作应用失败后的手动兜底。
- **Pages 可视化素材**：`pages.visualization` 45 条（`art.budget.*` / `art.latency` 等）——
  预算、账单、配送等可视化块的素材命名（A：字符串；具体渲染形态 C）。

## 5. 移除与收缩（A）

| 功能 | 证据 |
| --- | --- |
| Cloud Environments | 设置 slug `cloud-environments`、`cloud-settings` 消失；`settings.cloudEnvironments` 58 条文案消失；路由 `/settings/cloud-environments`、`?tab=preferences` 消失；`coding` 组 11 → 8 |
| SSH 连接页 | 路由 `/settings/connections/ssh` 消失 |
| Mission Control | 路由 `/mission-control` 消失 |
| 收件箱自动化 | `inbox.automations` 45 条消失（由 `scheduled.directory` 取代） |
| 用户规则 | `settings.userRules` 34 条消失 |
| MCP 模板安装 | `workspace-plugins.mcp-template-setup` 38 条消失 |
| Orbit 反馈 | `orbit.feedback` 23 条消失 |
| 底部面板 / 工作位置 | 命令 `toggleBottomPanel`、`composer.toggleWorkRunLocation` 消失 |
| MCP 重载方法 | app-server `config/mcpServer/reload` 消失 |
| 15 个 IPC 频道 | 见 §6.2 |

## 6. 注册表与协议

| 表 | 26.1117 | 26.1209 | 差异 |
| --- | ---: | ---: | --- |
| 命令 | 159 | **171** | +14 / −2 |
| IPC 频道 | 30 | **18** | +3 / −15 |
| app-server 方法 | 191 | **194** | +4 / −1 |
| 路由字符串 | 177 | **184** | +11 / −4 |
| 设置 slug | 53 | **52** | +1 / −2 |
| 设置 capability | 40 | **40** | — |

### 6.1 设置

`code/app-261209/settings/_SETTINGS_MAP.json`：

- 描述符表仍来自 `settings/897228.23e5da3446.js`（`HX:[…]`），顺序表来自
  `settings/610328.76ea21ce4f.js`（`eX`），可见性来自 `settings/545487.b340e25ff0.js`
  （`ea` capability / `eo` web 可见表），懒加载表来自 `settings/925098.35be929f0b.js`。
- **7 个导航组不变**，但组成变了：`profile`(1)、`account`(10)、`app`(**9→10**)、
  `data-privacy`(6)、`teams`(1)、`integrations`(**13→14**)、`coding`(**11→8**)。
- `allowed_on_web` 仍是 13 个 slug；capability 仍是 40 条，无增删。
- slug → 实现 chunk 的映射解析到 54 项（45 项能取到 chunk id）。

### 6.2 命令 / IPC / 协议方法 / 路由

新增命令：`focusTab1`–`focusTab9`、`toggleOmniDot`、`toggleChatFocus`、`newPrivatePage`、
`page.editSheetLink`、`composer.openEnvironmentPicker`；
移除：`toggleBottomPanel`、`composer.toggleWorkRunLocation`。

IPC 频道从 30 降到 **18**。本版做了**跨两个档案的全量重扫**（9,757 个 JS / 249.1 MiB）确认这不是
拆包造成的漏采（`code/app-261209/main-process/_IPC_CHANNELS.json`，A）：

- 新增：`codex_desktop:connect-app-data-worker`、`codex_desktop:connect-browser-page`、
  `codex_desktop:record-meeting-click`（后者与 Orbit Meetings 同批出现）。
- 移除：`app-server-window-ready`、`browser-page-event`、`browser-sidebar-runtime-message`、
  `check-for-updates`、`get-browser-webmcp-policy`、`get-fast-mode-rollout-metrics`、
  `get-initial-sidebar-bootstrap`、`get-initial-window-appearance`、`network-online`、
  `show-context-menu`、`start-link-drag`、`startup-progress`、`system-theme-variant-updated`、
  `take-initial-switch-status`、`trigger-sentry-test`。

app-server 方法新增：`thread/search/stream`、`thread/search/stream/cancel`、
`thread/sample/textDelta`、`fs/createUniqueDirectory`；移除 `config/mcpServer/reload`。
`thread/search/*` 只出现在 `app-server-host.js`，`thread/search/partial` 同时出现在
`chat-search-worker.js` 与 `sqlite-writer.js`，说明搜索流是主进程内部多进程协作（A：文件集合；
调用时序 C）。

新增路由：`/scheduled/:automationId`、`/scheduled/automation/:automationId`、
`/settings/passwords`（`/scheduled` 本身在 26.1117 已存在）、`/library?tab=all`、`/plugins?directoryTab=personal`、
`/classes/tools/new`、`/classes/:courseId/offerings/:offeringId/tools/new`、
`/classes/tutors/:tutorId/author`、`/backend-api/learning/courses`、`/backend-api/music/play`、
`/backend-api/aip/ledger/tax_documents/`。

## 7. 安装层

- `app\resources\app.asar` **27,378,501 B**，`app\resources\webview.asar` **436,625,240 B**；
  sha256 分别是 `EAD6CCB1…`、`3A50FE0F…`（`manifest.json` → `files`）。
- 新增宿主二进制 **`app\resources\codex-code-mode-host.exe`（67,983,152 B）**——"code mode" 独立宿主，
  26.1117 无此文件（A）。
- `codex.exe` 407,428,400 → **389,056,816 B**；`chrome.dll` 341,041,456 → **346,815,792 B**
  （Chromium 159.0.8154.59）；`ChatGPT.exe` 5,003,568 → **5,079,856 B**；`Codex.exe` 20,272 B 不变。
- 随包资源：`cua_node` 2,164 文件 / 232.8 MiB（26.1117：2,258 / 294.7 MiB）；`plugins` 314 文件 /
  16.1 MiB（421 / 25.0 MiB），插件名单不变（browser、chrome、codex-app-tools、computer-use、
  deep-research、latex、plan、unified-computer-use、visualize）；`skills` 40 文件（30）；
  `tectonic` 仍是 4 / 46,734 B。
- **新增 `plugin_signatures`：28 个文件 / 8.1 MiB**（A：`bundled_resources` 段），与插件签名校验相关（C）。
- `AppxManifest.xml` 9,396 → 9,654 B（能力/协议细节见 `manifest.json` → `manifest_capabilities`）。

## 8. 快照与复核

本次快照 `code/app-261209/`：**344 个文件 / 22 个模块 / raw 70,136,891 B / formatted
110,402,152 B**（`_MODULE_INDEX.json`）。前 8 个体量模块：

| 模块 | 文件 | raw MiB |
| --- | ---: | ---: |
| main-process | 59 | 17.2 |
| settings | 32 | 8.5 |
| learning | 17 | 7.6 |
| chatgpt-surfaces | 45 | 6.7 |
| business | 20 | 4.7 |
| spaces | 15 | 4.3 |
| conversation | 19 | 3.6 |
| enterprise-trust | 14 | 2.6 |

本轮修正了四处采集缺陷（都可复现）：

1. **配额截断导致新功能 chunk 缺席**：按命名空间打分排序时 `chatgpt-surfaces` 只取 17 个文件，
   Dashboard / Orbit / Classroom / Scheduled 的 10 个关键 chunk 全被排到配额之外。
   已把 `chatgpt-surfaces` 调到 46、`business` 20、`plugins` 13、`dot` 14，并补抽
   `96680`、`96707`、`991618`、`857687`、`384827`、`693120`、`804597`、`281997`、`712278`、`517779`。
2. **共享 chunk 跨模块重复**：`925098`（设置懒加载表）、`610328`（设置导航顺序表）被同时抽进
   `chatgpt-surfaces` / `workspace-agents`；已按"优先保留 `settings-*` 手工指定"的规则去重，
   现在 22 个模块目录内 **0 重复文件名**。
3. **注册表脚本与快照口径不一致**：`manifest.json` 的 `extraction` 段、`history` 段已按
   `_MODULE_INDEX.json` 重算（旧的 300 文件/21 模块记录不再保留）。
4. **文档引用 vs 磁盘**：自检发现 `217199.0e56d54041.js`（工作区邀请 40 条全带描述）与
   `916431.4080bc2487.js`（`/library?tab=all` 导航）在包里存在但没进快照，
   已由 `code/tools/plan-fixups-261209.mjs` 的 evidence 段补进 `misc/` 与 `left-nav/`，现在文档里出现的
   每个 chunk 都能在 `code/app-261209/` 找到（脚本见 `.work/261209/selfcheck.mjs`）。

## 9. 复现

```powershell
$R = "C:\Program Files\WindowsApps\OpenAI.Codex_26.1209.2433.0_x64__2p2nqsd0c76g0"
$A = "$R\app\resources\app.asar"
$V = "$R\app\resources\webview.asar"

node code\tools\inventory-261209.mjs          # 双 asar 全量清单 -> inventories/inventory-261209.json
node code\tools\chunkmap-261209.mjs           # runtime 映射表
node code\tools\scan-messages-261209.mjs      # 全量 i18n -> .work/261209/i18n.json
node code\tools\cluster-261209.mjs
node code\tools\plan-261209.mjs               # 模块配额 + 命名空间打分 -> .work/261209/extract-plan.json
node code\tools\plan-fixups-261209.mjs         # 补设置/入口/证据 chunk + 去跨模块重复（幂等）
node code\tools\extract-plan-261209.mjs .work\261209\extract-plan.json
node code\tools\reindex-261209.mjs            # 按各模块 _INDEX.json 重算 _MODULE_INDEX
node code\tools\settings-map-261209.mjs
node code\tools\settings-chunks-261209.mjs
node code\tools\commands-261209.mjs
node code\tools\ipc-channels-261209.mjs
node code\tools\methods-261209.mjs
node code\tools\routes-261209.mjs
node code\tools\i18n-diff-261209.mjs          # -> .work/261209/i18n-diff.json
node code\tools\manifest-261209.mjs
foreach ($m in (Get-ChildItem code\app-261209 -Directory | Where-Object { $_.Name -notlike "_*" }).Name) {
  node code\tools\catalog.mjs "code\app-261209\$m" "code\app-261209\$m\_CATALOG.json" --literals-out ".work\261209\literals\$m.json"
}
node code\tools\mod-readme-261209.mjs
```

## 10. 边界

只读安装目录；未写入 `C:\Program Files\WindowsApps`；未读取 `auth.json`、`settings.dat`、
任何 `.sqlite`、日志正文或会话缓存；未做运行时插桩。文中"新增/可见"是静态代码与文案证据，
实际可见性仍受账号、workspace 与 feature flag 影响（C）。所有语义化函数名均为按用途重命名，
不是压缩前的原始名。
