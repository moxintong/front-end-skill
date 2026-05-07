---
name: file-upload
description: 附件/图片上传组件，支持裁剪、预览、多文件上传。适用于需要上传文件的场景。
---

# file-upload

本技能用于在项目中实现文件上传功能，支持图片上传（带裁剪）、普通附件上传、多文件上传等。

## 何时调用本技能

- 当用户需要在页面中添加上传功能（如上传头像、上传身份证、上传附件列表等）时。
- 当用户询问如何使用 `file-upload` 组件或 `src/submodules/file-upload` 时。

## 输入（Input）

用户通常会提供以下需求：
- 上传类型（图片或普通文件）
- 是否需要裁剪（仅图片且单张有效）
- 数量限制（单张或多张）
- 文件大小限制
- 允许的文件格式

## 输出（Output）

你需要生成或修改 Vue 组件代码：
1.  在 `<script>` 中引入组件：`import fileUpload from '@/submodules/file-upload/views/index.vue'`
2.  在 `components` 中注册：`components: { fileUpload }`
3.  在 `<template>` 中使用组件：`<file-upload v-bind="uploadOptions" @successCallback="handleUploadSuccess" />`
4.  在 `data` 中配置参数对象（如 `uploadOptions`）。

## 强制规则（Constraints）

1.  **路径必须正确**：必须引入 `import fileUpload from '@/submodules/file-upload/views/index.vue'`。
2.  **裁剪限制**：若开启裁剪 (`isAutoCrop: true`)，必须设置 `multiple: false`，且仅适用于图片。
3.  **回调处理**：必须监听 `@successCallback` 事件来获取上传成功后的文件列表。
4.  **样式兼容**：组件自带样式，但在弹窗或特殊布局中使用时可能需要调整容器样式。
5.  **预览功能**：组件内置了 `v-viewer` 图片预览和 `iframe` 文件预览，无需额外实现预览逻辑，除非用户有特殊定制需求。

## 引用资源

- API 文档：[resources/api-reference.md](resources/api-reference.md)
- 使用示例：[examples/usage.md](examples/usage.md)
- 代码模板：[templates/component-usage.vue](templates/component-usage.vue)
