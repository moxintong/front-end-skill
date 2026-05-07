---
name: preview-module
description: 通用附件预览组件，支持 PDF、Word、Excel、PPT、图片、文本及 CSV 等多种格式的在线预览。
---

# preview-module

本技能用于在项目中集成统一的附件预览功能。支持多种文件格式的在线预览、下载及打印。

## 何时调用本技能

- 当用户需要实现文件预览功能时（如点击附件查看详情）。
- 当用户询问如何预览 docx, pdf, pptx, excel 等格式文件时。
- 当用户提到 `preview-file` 子模块或 `src/submodules/preview-file` 时。

## 输入（Input）

用户通常会提供：
- **文件 ID (file_id)**：文件的唯一标识符。
- **文件名 (name)**：用于推断文件类型（扩展名）及显示。
- **文件源地址 (src)**：可选，自定义的文件下载/预览地址。
- **预览路由地址 (routeUrl)**：可选，指定预览服务器上的文件路径。

## 输出（Output）

你需要生成或修改代码以使用预览功能：
1.  **路由跳转方式**（推荐）：通过路由跳转到预览页面。
    ```javascript
    this.$router.push({
      path: '/preview-file',
      query: { file_id: '...', name: '...', src: '...' }
    })
    ```
2.  **组件引用方式**（较少用，一般作为独立页面）：
    ```javascript
    import ViewFile from '@/submodules/preview-file/views/view-file/index.vue'
    ```
    ```html
    <view-file :id="fileId" :name="fileName" :fileType="fileType" />
    ```

## 强制规则（Constraints）

1.  **路由参数**：必须传递 `file_id` 和 `name`（或显式指定 `fileType`），否则无法判断如何渲染。
2.  **依赖环境**：预览 docx 需要 `@vue-office/docx`，pdf 需要 `@vue-office/pdf` 等依赖，确保项目已安装。
3.  **WPS 集成**：若配置了 `__CONFIG__.wpxOfficeAppid`，docx 预览可能会走 WPS 在线预览逻辑（视组件具体实现而定，当前分析主要关注 Vue Office 实现）。

## 引用资源

- API 文档：[resources/api-reference.md](resources/api-reference.md)
- 使用示例：[examples/usage.md](examples/usage.md)
- 代码模板：[templates/component-usage.vue](templates/component-usage.vue)
