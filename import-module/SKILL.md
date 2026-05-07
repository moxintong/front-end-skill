---
name: import-module
description: 通用数据导入组件，支持文件上传、模板下载、进度查看及导入结果反馈。
---

# import-module

本技能用于在项目中集成统一的数据导入功能。组件封装了导入配置获取、弹窗展示、文件上传及结果反馈等逻辑。

## 何时调用本技能

- 当用户需要在页面中添加“导入”功能时（如批量导入用户、导入配置等）。
- 当用户提到 `import` 子模块或 `src/submodules/import` 时。

## 输入（Input）

用户通常会提供：
- **导入编码 (Code)**：后端定义的导入任务配置标识（如 `UnifyExportConfigImport`）。
- **按钮文本 (Button Text)**：导入按钮显示的文字（默认为“批量导入”）。
- **其他请求参数 (Other Req Info)**：导入时需附带的额外参数（字符串格式）。
- **按钮样式**：按钮类型（primary, success 等）或展现形式（button/text）。

## 输出（Output）

你需要生成或修改 Vue 组件代码：
1.  引入组件：`import ImportButton from '@/submodules/import/views/import-button.vue'`
2.  注册组件：`components: { ImportButton }`
3.  在模板中使用：`<import-button v-bind="importConfig" @importCallback="handleImportSuccess" />`
4.  配置数据对象（`importConfig`）。

## 强制规则（Constraints）

1.  **路径准确**：组件路径为 `@/submodules/import/views/import-button.vue`。
2.  **Code 必填**：`code` 属性是必须的，它决定了导入的业务逻辑。
3.  **参数传递**：`otherReqInfo` 如果需要传递复杂参数，请确保后端支持的格式（通常为字符串或序列化后的 JSON）。
4.  **回调处理**：虽然组件提供了 `@importCallback`，但目前的实现似乎更多依赖内部状态管理，`closeBaseDialog` 事件用于处理弹窗关闭和刷新列表。

## 引用资源

- API 文档：[resources/api-reference.md](resources/api-reference.md)
- 使用示例：[examples/usage.md](examples/usage.md)
- 代码模板：[templates/component-usage.vue](templates/component-usage.vue)
