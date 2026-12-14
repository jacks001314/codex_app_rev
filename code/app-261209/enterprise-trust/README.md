# enterprise-trust

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 14 个文件 / raw 2.6 MB / formatted 4.2 MB，模块级文案 2328 条（210 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `674067.874a627b21.js` | 1164559 | 289 | namespace-score |
| `393093.5e5681875c.js` | 240506 | 344 | namespace-score |
| `418269.b5c67ca02a.js` | 189524 | 351 | namespace-score |
| `977514.1a7dcb779b.js` | 186519 | 298 | namespace-score |
| `583345.87d2948cfb.js` | 185236 | 240 | namespace-score |
| `855713.faa1f8d520.js` | 161429 | 156 | namespace-score |
| `841634.1602441c5f.js` | 128854 | 114 | namespace-score |
| `669180.f13df5ab5e.js` | 115233 | 128 | namespace-score |
| `241608.0eb655fbbb.js` | 90702 | 83 | namespace-score |
| `583006.18768f6bf8.js` | 75493 | 113 | namespace-score |
| `470057.bd1df4af89.js` | 63259 | 155 | namespace-score |
| `39295.b59f53db32.js` | 48813 | 67 | namespace-score |
| `469182.bdc032def8.js` | 38437 | 51 | namespace-score |
| `677105.6f650f921e.js` | 19500 | 46 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `chatgpt.rosalind_access` | 312 |
| `restricted.environmentSetup` | 276 |
| `restricted.aeonMessaging` | 137 |
| `restricted.aeon` | 134 |
| `chatgpt.privacy_center` | 128 |
| `security.scanDetail` | 74 |
| `rosalind.labWorkspace` | 64 |
| `security.repositories` | 61 |

## 开发者描述（节选）

- `environmentSetup.conflict.reapplyPromptWithEditorState` — The published environment changed, so a new draft based on the latest published version is now loaded in this chat. Reapply the environment changes we discussed in this conversation to this new draft, preserving the newer published changes. Ask me if the changes conflict.{hasUnsavedChanges, select, true { My unsaved editor changes haven\u2019t been applied to this draft.} other {}}
  - User message sent after same-chat environment conflict recovery. Include the final sentence only when local editor changes or inputs are preserved separately from the replacement draft.
- `environmentSetup.conflict.reviewAfterUnknownPublish` — We couldn\u2019t confirm the last publish. This chat now has a fresh draft from the latest saved version. Compare it with the changes we discussed and tell me what may be missing. Do not reapply changes or publish unless I ask.
  - User message requesting a read-only review after replacing a locked setup draft in the same chat
- `environmentSetup.publicationHandoff.prompt` — The environment was published. A new draft based on the latest published version is now loaded in this chat. Wait for my next changes; do not reapply previous changes or publish anything.
  - Message sent automatically after Publish attaches the next editable draft to the same environment setup chat. The agent should wait for new editing instructions.
- `orbit.browserAnnotations.restoreUnavailable` — Couldn't restore all queued annotations. Reopen this chat to try again
  - Durable annotation uploads could not be read; saved request identities remain available for retry and no data is removed
- `orbit.feedback.openError` — Couldn\u2019t open feedback. Please try again
  - Error shown when the Dots feedback form cannot open
- `orbit.feedback.roomUnavailable` — Wait for this Dot\u2019s conversation to load, then try feedback again.
  - Shown when the Dot's conversation is not ready for feedback

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
