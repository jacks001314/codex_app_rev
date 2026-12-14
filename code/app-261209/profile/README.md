# profile

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 8 个文件 / raw 0.8 MB / formatted 1.4 MB，模块级文案 584 条（133 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `596509.7befcc60d2.js` | 236036 | 172 | namespace-score |
| `526982.0decf4662a.js` | 150924 | 106 | namespace-score |
| `584510.0325e6e453.js` | 148618 | 112 | namespace-score |
| `775570.483c485094.js` | 75769 | 97 | namespace-score |
| `216699.c33fab2b47.js` | 63632 | 66 | namespace-score |
| `351719.4eade46f90.js` | 55121 | 49 | namespace-score |
| `861793.13effed8fe.js` | 45804 | 48 | namespace-score |
| `653676.e5827471f0.js` | 45161 | 76 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `codex.profileDropdown` | 50 |
| `codex.referralInviteModal` | 49 |
| `profile.showcase` | 40 |
| `codex.projectAppearance` | 39 |
| `profile.sticker` | 28 |
| `profile.edit` | 27 |
| `chatgpt.profile` | 20 |
| `composer.mode` | 19 |

## 开发者描述（节选）

- `chatgpt.profile.usage.chart.activity.aria_label` — Activity
  - Accessible label for the unified profile chart showing chat and token activity. Daily and weekly views use the stronger of the independently scaled chat and token levels; cumulative accumulates unified weekly activity.
- `chatgpt.profile.usage.chart.aria_label` — Codex token activity
  - Accessible label for the colored grid displaying the current user's daily, weekly, or cumulative Codex token activity on their profile page.
- `chatgpt.profile.usage.chart.chats.aria_label` — Chat activity
  - Accessible label for the profile chart showing daily, weekly, or cumulative chat counts.
- `chatgpt.profile.usage.tooltip.activity` — {view, select, daily {{chats, plural, one {# chat} other {# chats}} \xb7 {tokens} tokens on {date}} weekly {{chats, plural, one {# chat} other {# chats}} \xb7 {tokens} tokens on week of {date}} other {{chats, plural, one {# chat} other {# chats}} \xb7 {tokens} tokens through week of {date}}}
  - Tooltip for the unified profile activity chart, showing separate chat and token counts. chats is a nonnegative chat count, tokens is a localized compact token count, and date is a localized UTC date. view selects daily totals, weekly totals, or running totals from the start of the chart through that week.
- `chatgpt.profile.usage.tooltip.chats` — {view, select, daily {{count, plural, one {# chat} other {# chats}} on {date}} weekly {{count, plural, one {# chat} other {# chats}} on week of {date}} other {{count, plural, one {# chat} other {# chats}} through week of {date}}}
  - Tooltip for the profile chat activity chart. count is the nonnegative number of chats, date is a localized UTC date, and view selects daily, weekly, or cumulative totals.
- `chatgpt.profile.usage.tooltip.cumulative` — {tokens} tokens through week of {date}
  - Short tooltip and accessible label for a column in the user's profile cumulative Codex token-activity chart. {tokens} is the localized compact running token total from the start of the chart through that week, possibly zero; {date} is the localized UTC date and year of the week's first day. This is a cumulative total, not the total for only that week.

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
