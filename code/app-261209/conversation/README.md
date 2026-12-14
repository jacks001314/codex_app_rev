# conversation

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 19 个文件 / raw 3.6 MB / formatted 6.6 MB，模块级文案 3340 条（457 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `676334.7f36d31d8e.js` | 638254 | 205 | namespace-score |
| `210371.f34bef2780.js` | 602120 | 445 | namespace-score |
| `829535.4cf0bb0897.js` | 532192 | 388 | namespace-score |
| `164460.fe78c871a9.js` | 321134 | 1046 | namespace-score |
| `171503.52f6ef236a.js` | 235133 | 153 | namespace-score |
| `973184.19b1c7e2e0.js` | 200385 | 151 | namespace-score |
| `440149.cfb6a5b83c.js` | 179348 | 132 | namespace-score |
| `567031.49ecf116ad.js` | 167913 | 95 | namespace-score |
| `98869.be91c9c34c.js` | 122874 | 115 | namespace-score |
| `654138.0aa1c5d5b8.js` | 116281 | 100 | namespace-score |
| `386502.463c4ece70.js` | 99912 | 100 | namespace-score |
| `426743.870e50847d.js` | 98078 | 88 | namespace-score |
| `707363.7d7b3482de.js` | 97214 | 74 | namespace-score |
| `181871.b7e0125a1d.js` | 77637 | 77 | namespace-score |
| `583168.087d71dcb8.js` | 76817 | 84 | namespace-score |
| `254969.bb3419286a.js` | 74087 | 86 | namespace-score |
| `312708.4ec1071a1a.js` | 65647 | 89 | namespace-score |
| `483412.4177caf311.js` | 64286 | 56 | namespace-score |
| `716164.69ffb7fd1f.js` | 52841 | 68 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `localConversation.mcpToolActivity` | 721 |
| `chatgptConversations.gpts` | 157 |
| `localConversation.codexTool` | 101 |
| `localConversation.mcpToolApproval` | 101 |
| `codex.review` | 86 |
| `localConversation.pageToolActivity` | 84 |
| `codex.cme` | 83 |
| `chatgptConversations.shareDialog` | 74 |

## 开发者描述（节选）

- `chatgpt.codeBlocks.autosave.error` — Could not save code changes
  - Error toast shown when edits to a ChatGPT code block could not be saved after retrying
- `chatgpt.codeBlocks.autosave.retry` — Retry
  - Button to retry saving edits to a ChatGPT code block after a save failure
- `chatgpt.latex.revision.sourceTooLarge` — This LaTeX document is too large to revise
  - Error shown when a LaTeX document exceeds the one MiB source limit for a chat revision.
- `chatgpt.voice.audio_attachment.recording.toast.error` — Couldn't record audio. Check microphone access and try again.
  - Error shown when recording an audio attachment fails, suggesting that the user check microphone permission before retrying
- `chatgptConversations.seoImagegenReplay.filesUnavailable` — Your prompt is saved, but the reference images couldn\u2019t be restored. Please attach them again before sending
  - Error after logging in from an SEO image generation page when the saved reference images cannot be loaded
- `codeReview.captureUpsell.recordPrompt` — Record a short demo of the changes in {url} using the PR\u2019s latest revision. Show me the video here as a local draft. Wait for my approval before uploading or posting it.
  - Request sent to Capture after the author clicks Record a demo. The URL identifies the pull request.

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
