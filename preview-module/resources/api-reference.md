# preview-module 组件 API 参考

## 预览页面 (ViewFile / PreviewFile)

### 属性 (Props)

| 属性名 | 类型 | 默认值 | 描述 |
| --- | --- | --- | --- |
| `id` | String | `''` | **必填**。文件 ID，用于构建下载链接或识别文件。 |
| `name` | String | `''` | **必填**。文件名，组件根据后缀名（如 .pdf, .docx）决定渲染器。 |
| `fileType` | String | `''` | 显式指定文件类型（如 `'pdf'`, `'docx'`），若未传则尝试从 `name` 推断。 |
| `src` | String | `''` | **可选**。自定义文件下载/预览地址。若不传，默认使用 `/file/sambaFile.do` 接口。 |
| `routeUrl` | String | `''` | **可选**。指定预览服务器上的文件路径，优先级高于 `src`。 |
| `type` | String | `''` | **可选**。当作为组件内嵌使用时，可传 `'component'`，此时 `src` 属性生效；否则优先从 `$route.query` 获取。 |

### 支持的文件类型

| 类型 | 扩展名 | 依赖库 |
| --- | --- | --- |
| PDF | `.pdf` | `@vue-office/pdf` |
| Word | `.docx`, `.doc` | `@vue-office/docx` (doc需后端转或兼容) |
| Excel | `.xlsx`, `.xls` | `@vue-office/excel` |
| PPT | `.pptx` | `@vue-office/pptx` |
| 文本 | `.txt` | 原生 `<textarea>` |
| CSV | `.csv` | `papaparse` 解析 + 表格展示 |
| HTML | `.html` | `innerHTML` 渲染 |
| Markdown | `.md` | `markdown-it` 渲染 |

### 路由参数 (Query Params)

| 参数名 | 类型 | 描述 |
| --- | --- | --- |
| `file_id` | String | 文件 ID |
| `name` | String | 文件名 |
| `src` | String | 自定义下载地址 |
| `routeUrl` | String | 服务器路径地址 |
| `print` | Boolean | 是否自动弹出打印窗口 |
| `autoPrint` | Boolean | 是否在渲染完成后自动打印 |

## 注意事项

1.  **依赖注入**：
    - 组件内部依赖 `config.js` 中的 `__CONFIG__.requestBaseUrl`，请确保项目已正确配置全局变量。
    - 若需支持 WPS 在线预览，需配置 `__CONFIG__.wpxOfficeAppid`。

2.  **样式**：
    - 组件使用了 `view-file` 类名和 scoped CSS，确保样式隔离。
    - 打印样式使用了 `print-js` 库，并在组件内定义了 `@media print` 相关的 CSS。

3.  **兼容性**：
    - `.doc` 格式预览可能存在兼容性问题，建议后端转为 `.docx` 或 PDF。
    - 图片预览未在 `view-file/index.vue` 中显式列出，但通常可以通过 `<img>` 标签直接展示（若支持）。
