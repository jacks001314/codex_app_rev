# workspace-agents

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 9 个文件 / raw 1.3 MB / formatted 2.2 MB，模块级文案 1294 条（81 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `971295.9a1cb84f37.js` | 635258 | 492 | namespace-score |
| `925665.c0415bd6fe.js` | 178122 | 318 | namespace-score |
| `245794.0318c46c57.js` | 128852 | 140 | namespace-score |
| `381094.d1e25b2b52.js` | 95730 | 107 | namespace-score |
| `306668.4136e593f8.js` | 74824 | 60 | namespace-score |
| `594013.9f5af10233.js` | 66742 | 122 | namespace-score |
| `999490.82b7162cda.js` | 64111 | 119 | namespace-score |
| `111761.e04eb6e7f6.js` | 47432 | 72 | namespace-score |
| `402678.60cfcc2c19.js` | 45994 | 57 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `workspaceAgents.builder` | 327 |
| `workspaceAgents.convertToDot` | 205 |
| `teams.icons` | 100 |
| `Hermes.GptStudio` | 63 |
| `settings.nav` | 53 |
| `workspaceOwnerOnboarding.shortcut` | 52 |
| `workspaceOwnerOnboarding.invitations` | 50 |
| `workspaceAgents.skillIcon` | 49 |

## 开发者描述（节选）

- `accountSwitch.loading.logoutAllPrimary` — Logging out of all accounts
  - Primary loading message shown while the app is logging out all stored switched accounts
- `accountSwitch.loading.logoutPrimary` — Logging out of account
  - Primary loading message shown while the app temporarily switches accounts to log out a non-current account
- `accountSwitch.loading.primary` — Switching accounts
  - Primary loading message shown while the app is loading after switching accounts
- `accountSwitch.loading.secondary` — Please wait
  - Secondary loading message shown while the app is loading after switching accounts
- `admin-invite.domainCompletion.hint` — Press Tab to complete the email address with @{domain}.
  - Screen reader hint while entering a workspace invitation. The domain is the part of the inviter's email after the at sign. Tab accepts the suggested address.
- `admin-invite.domainCompletion.key` — Tab
  - Small keyboard key label after a suggested email domain in workspace invites. Use the local name of the Tab key.

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
