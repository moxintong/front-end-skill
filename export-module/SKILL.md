---
name: export-module
description: 通用数据导出组件，支持同步/异步导出、权限验证、可选字段及导出任务列表查看。
---

# export-module

本技能用于在项目中集成统一的数据导出功能，包括导出按钮 (`export-button`) 和导出任务列表 (`export-button-list`)。

## 何时调用本技能

- 当用户需要在页面中添加“导出”功能时。
- 当用户需要查看或管理后台异步导出的任务进度时。
- 当用户提到 `export-v1.0` 或通用导出组件时。

## 输入（Input）

用户通常会提供：
- **导出编码 (Code)**：后端定义的导出任务标识（如 `SysLogInfoList_async`）。
- **额外参数 (Extra Params)**：查询条件或过滤参数（如 `name`, `dateRange` 等）。
- **导出限制**：是否允许导出 (`isCanExport`) 及不允许时的提示文案。
- **任务列表源 (Src)**：导出任务列表的 iframe 地址（通常由后端提供或配置）。

## 输出（Output）

你需要生成或修改 Vue 组件代码：
1.  引入组件：
    ```javascript
    import ExportButton from '@/submodules/export-v1.0/export-button.vue'
    import ExportButtonList from '@/submodules/export-v1.0/export-button-list.vue'
    ```
2.  注册组件：`components: { ExportButton, ExportButtonList }`
3.  在模板中使用：
    ```html
    <export-button v-bind="exportConfig" />
    <export-button-list :src="taskListSrc" />
    ```
4.  配置数据对象（`exportConfig` 等）。

## 强制规则（Constraints）

1.  **路径准确**：组件路径为 `@/submodules/export-v1.0/`，请勿使用旧的 `export` 路径除非项目别名已配置。
2.  **参数对象化**：建议使用 `v-bind="configObj"` 的形式传递参数，保持模板整洁。
3.  **权限控制**：`isCanExport` 默认为 `true`，若需控制（如未选择数据时禁止导出），请显式传入 `false` 并提供 `notAllowedExportText`。
4.  **异步导出**：若为异步导出任务，建议同时添加 `export-button-list` 以便用户查看进度。

## 引用资源

- API 文档：[resources/api-reference.md](resources/api-reference.md)
- 使用示例：[examples/usage.md](examples/usage.md)
- 代码模板：[templates/component-usage.vue](templates/component-usage.vue)
