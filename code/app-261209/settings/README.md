# settings

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 32 个文件 / raw 8.5 MB / formatted 13.4 MB，模块级文案 5889 条（837 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `897228.23e5da3446.js` | 2487679 | 0 | settings-descriptors |
| `925098.35be929f0b.js` | 1850691 | 0 | settings-loader |
| `436644.6e3dde1a41.js` | 361371 | 313 | namespace-score |
| `905476.459162c504.js` | 349883 | 1163 | namespace-score |
| `499448.4f883282ef.js` | 312804 | 251 | namespace-score |
| `186224.25b6f31ecb.js` | 242243 | 387 | namespace-score |
| `709474.2f52f02195.js` | 221787 | 168 | namespace-score |
| `526419.962d13c712.js` | 211636 | 300 | namespace-score |
| `961101.d68d0658d6.js` | 192228 | 281 | namespace-score |
| `775803.126f5c0e58.js` | 183827 | 239 | namespace-score |
| `681719.502b43e71a.js` | 172732 | 288 | namespace-score |
| `257497.50e4f71fe6.js` | 147512 | 198 | namespace-score |
| `22207.d94a4f1a8c.js` | 143832 | 218 | namespace-score |
| `744837.5111a2e357.js` | 140393 | 229 | namespace-score |
| `545487.b340e25ff0.js` | 140188 | 0 | settings-visibility |
| `55485.734f18bb51.js` | 138656 | 179 | namespace-score |
| `313967.69238c07cb.js` | 134929 | 247 | namespace-score |
| `578167.c0467596bb.js` | 127673 | 183 | namespace-score |
| `567689.6e923c9519.js` | 120124 | 164 | namespace-score |
| `860002.34a8496164.js` | 119137 | 149 | namespace-score |
| `944234.d2c49e39ce.js` | 113296 | 160 | namespace-score |
| `862354.66c11db6b7.js` | 104470 | 151 | namespace-score |
| `555256.30f110fb99.js` | 102935 | 163 | namespace-score |
| `103493.6be1443098.js` | 100718 | 107 | namespace-score |
| `28554.68ddb5dc9a.js` | 99182 | 151 | namespace-score |
| `610328.76ea21ce4f.js` | 95211 | 0 | settings-nav |
| `409850.346c53ed95.js` | 95208 | 156 | namespace-score |
| `223933.9bf050ed1d.js` | 82691 | 204 | namespace-score |
| `992291.dd03560a33.js` | 79473 | 146 | namespace-score |
| `65289.3db415a62f.js` | 72347 | 82 | namespace-score |
| `754281.d4807a5f33.js` | 70697 | 107 | namespace-score |
| `323384.4bf0868370.js` | 60910 | 144 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `settings.chatGpt` | 626 |
| `settings.browserUse` | 276 |
| `settings.usage` | 266 |
| `settings.general` | 235 |
| `settings.remoteConnections` | 188 |
| `settings.chronicle` | 146 |
| `onboarding.health_department` | 145 |
| `settings.agent` | 145 |

## 开发者描述（节选）

- `accountSecurity.card.logoutEffects` — This can also sign out apps using this session and remove linked device trust.
  - Warning in the Account Security card before ending a remote session. Some associated apps may be signed out, and an associated trusted device may lose its trusted status.
- `accountSecurity.card.logoutMissing` — This session is no longer active. Ask for a fresh list or open Settings to check.
  - The selected session did not appear in the latest list when the user confirmed logout.
- `accountSecurity.card.logoutRevoked` — The selected session was logged out.
  - Confirmation in the Account Security card after the server acknowledges remote logout.
- `accountSecurity.card.logoutUnavailable` — Logout is unavailable for this session. Ask for a fresh list or open Settings to check.
  - The server rejected a remote logout in the Account Security card.
- `accountSecurity.card.logoutUnknown` — Logout was not confirmed. Ask for a fresh list or open Settings to check.
  - Shown after an uncertain remote logout response. The user needs to verify the result before trying again.
- `accountSwitch.loading.logoutAllPrimary` — Logging out of all accounts
  - Primary loading message shown while the app is logging out all stored switched accounts

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
