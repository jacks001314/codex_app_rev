# app-shell

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 14 个文件 / raw 1.4 MB / formatted 2.2 MB，模块级文案 1103 条（45 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `78388.3626573f8d.js` | 328550 | 322 | namespace-score |
| `348410.b9b1b0bef0.js` | 283725 | 0 | entry-chunk |
| `871836.c092ffb952.js` | 219748 | 606 | namespace-score |
| `78564.a667c7b948.js` | 115782 | 430 | namespace-score |
| `356023.a9d41b2fa6.js` | 96905 | 0 | entry-chunk |
| `871838.acc95ee565.js` | 94023 | 53 | namespace-score |
| `284258.097e849663.js` | 66887 | 373 | namespace-score |
| `714544.0346e04c7e.js` | 59803 | 50 | namespace-score |
| `437750.18537ae3cc.js` | 57446 | 386 | namespace-score |
| `798066.638a1a2f73.js` | 50720 | 79 | namespace-score |
| `732188.a4d8b1c875.js` | 43158 | 35 | namespace-score |
| `421959.568eeacded.js` | 18793 | 0 | entry-chunk |
| `883398.12d9a6e686.js` | 7112 | 0 | entry-chunk |
| `203305.36534d55d5.js` | 757 | 0 | entry-chunk |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `settings.codexMicro` | 225 |
| `codex.command` | 174 |
| `codex.commandDescription` | 156 |
| `thread.browser` | 96 |
| `browser.bookmarks` | 77 |
| `browser.permission` | 76 |
| `codex.commandMenuTitle` | 43 |
| `codex.activity` | 42 |

## 开发者描述（节选）

- `codex.activity.markReadError` — Couldn\u2019t mark notifications as read. Try again.
  - Error when one or more Activity inbox read updates fail
- `codex.page.dot.ownerLabel.productName` — {mention, select, true {@} other {}}{hasOwner, select, true {{name}\u2019s {dot}} other {{dot}}}
  - Shared Page label for a dot, an always-on agent, using the responsible person's first name when known. dot is a common noun for the agent and must remain untranslated. Mention labels start with @. Never use the agent's private nickname.
- `codex.page.taskMention.ownerLabel` — @{name}\u2019s ChatGPT
  - ChatGPT task mention shown to someone other than its owner, using the owner's first name
- `codex.page.taskMention.selfLabel` — @ChatGPT
  - ChatGPT task mention shown to its owner or when the owner\u2019s name is unavailable; keep the product name
- `codex.pages.mentions.accessReviewUnavailable` — Page access request review is unavailable
  - Toast shown when an Activity notification cannot open a Page access request for review

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
