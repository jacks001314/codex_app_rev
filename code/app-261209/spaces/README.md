# spaces

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 15 个文件 / raw 4.3 MB / formatted 6.2 MB，模块级文案 1720 条（201 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `372292.51e60b0128.js` | 1125990 | 501 | namespace-score |
| `141673.f854c2c7ec.js` | 1000467 | 436 | namespace-score |
| `885939.403044d363.js` | 930734 | 393 | namespace-score |
| `509706.8856b8c286.js` | 332194 | 95 | namespace-score |
| `365122.04e06cc204.js` | 221200 | 134 | namespace-score |
| `163511.02aa897dab.js` | 217702 | 91 | namespace-score |
| `732309.6c0005c10b.js` | 161161 | 121 | namespace-score |
| `232015.caa1cbb985.js` | 96666 | 38 | namespace-score |
| `461577.06a39945ca.js` | 89971 | 55 | namespace-score |
| `901236.381a1a43ec.js` | 82028 | 104 | namespace-score |
| `135977.8d57da96f4.js` | 78456 | 80 | namespace-score |
| `725952.fb2ec20793.js` | 71261 | 42 | namespace-score |
| `874977.c45f07b0d1.js` | 57556 | 51 | namespace-score |
| `337184.8575a165ce.js` | 36464 | 42 | namespace-score |
| `561703.e402cb85b3.js` | 15902 | 39 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `codex.space` | 600 |
| `codex.pages` | 192 |
| `codex.page` | 164 |
| `space.pageTemplates` | 94 |
| `pages.visualization` | 45 |
| `space.welcome` | 42 |
| `space.introduction` | 38 |
| `pages.dashboard` | 36 |

## 开发者描述（节选）

- `artifactHandoff.untitledDocument` — Untitled document
  - Fallback name for a shared local document without a title
- `codex.activity.markReadError` — Couldn\u2019t mark notifications as read. Try again.
  - Error when one or more Activity inbox read updates fail
- `codex.page.dot.ownerLabel.productName` — {mention, select, true {@} other {}}{hasOwner, select, true {{name}\u2019s {dot}} other {{dot}}}
  - Shared Page label for a dot, an always-on agent, using the responsible person's first name when known. dot is a common noun for the agent and must remain untranslated. Mention labels start with @. Never use the agent's private nickname.
- `codex.page.taskMention.ownerLabel` — @{name}\u2019s ChatGPT
  - ChatGPT task mention shown to someone other than its owner, using the owner's first name
- `codex.page.taskMention.selfLabel` — @ChatGPT
  - ChatGPT task mention shown to its owner or when the owner\u2019s name is unavailable; keep the product name
- `codex.pages.comments.markReadError` — Could not mark this discussion as read. Reopen it to try again.
  - Error when saving the read state of a Page comment discussion

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
