# writing

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 6 个文件 / raw 0.4 MB / formatted 0.8 MB，模块级文案 214 条（25 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `502203.69684cbf41.js` | 116140 | 74 | namespace-score |
| `953347.30299a399a.js` | 111534 | 67 | namespace-score |
| `591210.6d499c1e78.js` | 106646 | 41 | namespace-score |
| `493889.14062af376.js` | 79481 | 31 | namespace-score |
| `178936.a660e8eac7.js` | 27862 | 2 | namespace-score |
| `679758.00641faf99.js` | 1694 | 1 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `codex.writingBlock` | 129 |
| `chatgptConversations.writingBlock` | 25 |
| `chatgptFilePreview.versionHistory` | 14 |
| `writingStyle.setup` | 10 |
| `beacons.connectApp` | 6 |
| `writingStyle.apps` | 6 |
| `library.image` | 3 |
| `artifactViewer.openInLibrary` | 2 |

## 开发者描述（节选）

- `codex.writingBlock.documentTabTitle` — Document
  - Title of a document writing block tab when the document has no title.
- `codex.writingBlock.header.title.fallback` — Writing
  - Short fallback title in the header of a writing block shared by local Codex threads and Quick Chat when the block does not provide a custom title.
- `codex.writingBlock.history.restoreError` — {conflict, select, yes {The document changed. Review the latest version and try again.} other {Could not restore this version. Try again.}}
  - Error when restoring a saved writing-block revision fails; the selected historical preview stays open
- `codex.writingBlock.messageTabTitle` — Message
  - Title of an expanded chat-message writing block tab when the block has no custom title.
- `writingStyle.notReady` — Writing style isn't ready yet. Try again.
  - Recoverable error when the Writing style setup dialog could not be loaded

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
