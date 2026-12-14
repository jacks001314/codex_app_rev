# left-nav

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 12 个文件 / raw 1.2 MB / formatted 2.2 MB，模块级文案 834 条（109 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `916431.4080bc2487.js` | 298462 | 0 | doc:/library?tab=all 导航 |
| `215702.f03a403e15.js` | 163584 | 178 | namespace-score |
| `129289.638aa069a3.js` | 129392 | 58 | namespace-score |
| `387212.7596136cfe.js` | 124856 | 143 | namespace-score |
| `498922.8c4bbc7278.js` | 121061 | 88 | namespace-score |
| `16841.2705c4f154.js` | 106830 | 87 | namespace-score |
| `649701.7d090bedbc.js` | 89988 | 76 | namespace-score |
| `6085.821d895879.js` | 61124 | 36 | namespace-score |
| `443093.4eee0de44a.js` | 53232 | 46 | namespace-score |
| `807357.5ddbaebd55.js` | 41474 | 76 | namespace-score |
| `112727.8fa1d8bf87.js` | 31787 | 40 | namespace-score |
| `992331.6371d719e4.js` | 23616 | 53 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `inbox.automations` | 129 |
| `automations.configuration` | 82 |
| `navigation.survey` | 49 |
| `automations.scheduled` | 42 |
| `settings.automations` | 38 |
| `automations.timeZones` | 25 |
| `libraryNext.delete` | 23 |
| `libraryNext.results` | 21 |

## 开发者描述（节选）

- `pages.templates.markImportFailed` — Slides imported, but couldn\u2019t mark them as a template. Select the same file to retry.
  - A PowerPoint import was saved but marking it as a template failed
- `pages.templates.pptxImportFailed` — Couldn\u2019t import this PowerPoint file. Try again.
  - Error importing a presentation template
- `sidebarElectron.archiveSuggestion.loadError` — Couldn't load all chats in {groupName}
  - Error shown when the remaining chats in a sidebar group cannot all be loaded for a bulk archive suggestion
- `sidebarElectron.archiveSuggestion.offer` — Archive the remaining chats in {groupName}?
  - Optional bulk archive suggestion after archiving several chats individually; groupName names a sidebar list, project, connection or section
- `sidebarElectron.archiveSuggestion.review` — Review
  - Opens the confirmation dialog to review a suggested bulk archive without archiving any chats
- `space.library.deletePagesFailed` — Some pages could not be deleted. Check Trash before trying again
  - Bulk Page deletion failed or permission changed; the person must check Trash because a Page tree may have been partially deleted

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
