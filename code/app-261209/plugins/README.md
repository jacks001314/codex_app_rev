# plugins

> 来源：`app.asar` / `webview.asar` → 26.1209 Rspack 数字 chunk；本目录 13 个文件 / raw 1.1 MB / formatted 2.1 MB，模块级文案 987 条（98 组）。

> 生产包无 sourcemap，符号名已压缩；下文出现的语义化名称是按用途重命名，不是原始名。

## 文件

| 文件 | 原始字节 | 消息数 | 选中原因 |
| --- | ---: | ---: | --- |
| `757719.831bea6b73.js` | 183077 | 162 | namespace-score |
| `884212.53f0177782.js` | 150948 | 109 | namespace-score |
| `48569.ff72622de0.js` | 130654 | 66 | namespace-score |
| `823004.3c0f3061b0.js` | 106521 | 96 | namespace-score |
| `127589.52ee8155eb.js` | 92465 | 103 | namespace-score |
| `333817.7b21cccd15.js` | 81977 | 67 | namespace-score |
| `156233.77033391ec.js` | 76608 | 79 | namespace-score |
| `749995.75297069c6.js` | 73211 | 74 | namespace-score |
| `819365.0a4430cfbd.js` | 63628 | 134 | namespace-score |
| `96707.ddb245f1d4.js` | 57776 | 50 | namespace-score |
| `375885.a46d4291e1.js` | 53316 | 54 | namespace-score |
| `135858.fa185c103d.js` | 48571 | 56 | namespace-score |
| `449932.7210ea9261.js` | 44300 | 50 | namespace-score |

## 文案命名空间

| 命名空间 | 条数 |
| --- | ---: |
| `plugins.detail` | 159 |
| `plugins.create` | 134 |
| `plugins.editor` | 89 |
| `skills.appsPage` | 79 |
| `plugins.accountingSetup` | 52 |
| `browserSkills.editor` | 42 |
| `plugins.report` | 42 |
| `plugins.personal-template` | 38 |

## 开发者描述（节选）

- `admin.plugins.v2.detail.create_custom_connector_modal.custom_name.label` — Custom name
  - Label above the editable suffix of the custom plugin name in the redesigned plugin admin template creation modal. The template name is shown as a fixed prefix inside the same field.
- `admin.plugins.v2.detail.create_custom_connector_modal.custom_name.placeholder` — Custom name
  - Placeholder inside the editable suffix portion of the custom plugin name field on the redesigned plugin admin template creation modal.
- `admin.plugins.v2.detail.create_custom_connector_modal.custom_name.workspace_placeholder` — for {workspaceName}
  - Placeholder for the editable custom plugin name suffix, after the fixed template name. workspaceName is the current workspace's display name; for example, the full field reads Oracle Analytics for HC Test Workspace.
- `admin.plugins.v2.detail.create_custom_connector_modal.description.label_220` — Description (220 characters)
  - Label and character limit for the description used by ChatGPT to select a custom plugin. The limit matches the installed-plugin prompt formatter.
- `admin.plugins.v2.detail.create_custom_connector_modal.description.placeholder` — Tell the model when to use this plugin
  - Placeholder in the optional description field when a workspace administrator creates a plugin instance from a plugin template in Admin Console. Asks the administrator to describe when the AI model should use this plugin. Keep the instruction concise.
- `admin.plugins.v2.detail.create_custom_connector_modal.risk_acknowledgment.verified_template_data_access_description` — This {templateName} template is verified by OpenAI, but OpenAI has not reviewed this specific MCP server. An untrusted server may access or steal information shared through app use, or trick ChatGPT into using tools in unintended ways, including changing or deleting data.
  - Warning shown beside the required risk-acknowledgment checkbox when a workspace administrator creates a custom MCP server from an OpenAI-verified provider template in the redesigned plugin admin creation modal. Explains that provider-template verification does not establish trust in the particular workspace-supplied server. An untrusted server can access information shared through app use and manipulate tool use to change or delete data. Placeholder {templateName} is the provider name, such as Snowflake.

## 复核

所有文件位于本目录；原始路径见 `_INDEX.json` 的 `archive_path`，模块级文案与 import 图见 `_CATALOG.json`。跨版本请勿用 chunk id 比对——每周重新编号。
