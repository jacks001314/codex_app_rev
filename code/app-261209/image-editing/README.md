# image-editing

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 8 个文件 / raw 0.8 MB / formatted 1.4 MB，模块级文案 440 条（290 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `158400.5f18a2e572.js` | 263705 | 127 | namespace-score |
| `416871.d9f8100857.js` | 184495 | 175 | namespace-score |
| `844484.84eb64d01d.js` | 111303 | 46 | namespace-score |
| `866966.96afb0f400.js` | 86072 | 42 | namespace-score |
| `639724.f67b5b14a5.js` | 53581 | 32 | namespace-score |
| `494836.82b13bed82.js` | 43443 | 18 | namespace-score |
| `35357.530685200b.js` | 40990 | 20 | namespace-score |
| `621779.f2cf62cfa9.js` | 16317 | 12 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `images.preview` | 27 |
| `images.discover` | 26 |
| `images.nova` | 25 |
| `imageTextEditing.layer` | 17 |
| `images.reference` | 11 |
| `chatgpt.image_gen` | 7 |
| `gifEditor.comments` | 6 |
| `imageSidePanel.aspectRatio` | 5 |

## 开发者描述（节选）

- `chatgpt.image_gen.create_later.card.toast.action_failed` — Couldn't update the scheduled image. Please try again.
  - Error toast when scheduling or resuming a delayed image request fails or times out. Retrying safely uses the same request.
- `chatgpt.image_gen.create_later.card.toast.action_failed.gif` — Couldn't update the scheduled GIF. Please try again.
  - Error toast after a signed-in Free user tries to schedule or resume an animated GIF in the Create Later card and the action fails. Asks the user to retry the scheduling action.
- `chatgpt.image_gen.create_later.notification_banner.button.enable` — Notify me
  - Short primary button label in the notification banner above the ChatGPT composer after a signed-in web user schedules an image with Generate later. Clicking it requests browser notification permission if needed, registers this browser for push notifications, and turns on Responses push notifications in ChatGPT settings.
- `chatgpt.image_gen.create_later.notification_banner.description` — We\u2019ll let you know when image generation finishes.
  - Reassuring body text in the browser notification banner above the ChatGPT composer after a signed-in web user schedules an image with Generate later. Enabling notifications lets ChatGPT notify the user when the scheduled image is ready.
- `chatgpt.image_gen.create_later.notification_banner.description.gif` — We\u2019ll let you know when GIF generation finishes.
  - Reassuring body text in the browser notification banner above the ChatGPT composer after a signed-in web user schedules an animated GIF with Generate later. Enabling notifications lets ChatGPT notify the user when that GIF is ready.
- `chatgpt.image_gen.create_later.notification_banner.title` — Get notified when your image is ready.
  - Short headline in the banner above the ChatGPT composer after a signed-in web user successfully schedules an image with Generate later. It invites the user to enable browser push notifications for image completion.

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
