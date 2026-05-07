# Front-end Skills Repository

这个项目是前端组专门用来存放 AI Skill 的共享仓库。我们不仅提供基础的代码生成能力，更致力于通过 Skill 化 的方式，将团队的《研发规范》和《组件复用指南》转化为可执行的自动化工具。

本项目的设计初衷是作为一个公共组件，通过 Git Submodule 的方式集成到各个具体的前端项目中。

## Skill 列表

以下是当前仓库中可用的 Skill 列表，按功能分类整理：

### 通用组件与工具

#### [export-module](./export-module/SKILL.md)
> 通用数据导出组件，支持同步/异步导出、权限验证、可选字段及导出任务列表查看。

- **何时调用**: 当用户需要在页面中添加“导出”功能，或需要查看/管理后台异步导出的任务进度时。
- **输入**: 导出编码 (Code)、额外参数 (Extra Params)。

#### [file-upload](./file-upload/SKILL.md)
> 附件/图片上传组件，支持裁剪、预览、多文件上传。适用于需要上传文件的场景。

- **何时调用**: 当用户需要在页面中添加上传功能（如上传头像、上传身份证、上传附件列表等）时。
- **输入**: 上传类型（图片/文件）、是否裁剪、数量限制。

#### [import-module](./import-module/SKILL.md)
> 通用数据导入组件，支持文件上传、模板下载、进度查看及导入结果反馈。

- **何时调用**: 当用户需要在页面中添加“导入”功能时（如批量导入用户、导入配置等）。
- **输入**: 导入编码 (Code)、按钮文本。

#### [preview-module](./preview-module/SKILL.md)
> 通用附件预览组件，支持 PDF、Word、Excel、PPT、图片、文本及 CSV 等多种格式的在线预览。

- **何时调用**: 当用户需要实现文件预览功能时（如点击附件查看详情）。
- **输入**: 文件 ID (file_id)、文件名 (name)。

#### [base-component-generator](./base-component-generator/SKILL.md)
> 生成符合团队规范的基础UI组件（Vue2+Element UI），含Props/Slots/API与示例。用户新建基础组件或补齐文档时调用。

- **何时调用**: 当需要新建基础组件或将散落的UI区块沉淀为可复用组件时。
- **输入**: 组件用途、Props/Slots需求、数据结构（如 items）。

#### [standard-theme-tokens](./standard-theme-tokens/SKILL.md)
> 生成并管理Design Tokens（颜色/间距/圆角/阴影/排版）。当需要统一主题变量、导出CSS Variables与Typography工具类及Mixin时调用。

- **何时调用**: 当项目需要统一主题变量或使用排版工具类/Mixin时。
- **输入**: 主题色、间距、圆角与排版偏好（可选）。

#### [standard-vue-table-coding-style](./standard-vue-table-coding-style/SKILL.md)
> 标准化构建 Vue2 列表页：查询区列数可配置、右侧按钮、展开/收起、操作区左右、表格含图片预览。

- **何时调用**: 当需要快速落地标准列表页、统一查询区交互与分页器位置时。
- **输入**: 查询字段与条件、表格列配置、接口与分页参数。

#### [standard-icon-usage](./standard-icon-usage/SKILL.md)
> 统一图标引入与使用规范（SVG Sprite/IconFont）。当需要规范图标命名、尺寸与引用方式时调用。

- **何时调用**: 当新增或接入图标资源，或需要改造历史图标用法时。
- **输入**: 图标资源路径、命名约定（kebab-case）、尺寸规范（16/20/24）。

#### [component-readme-generator](./component-readme-generator/SKILL.md)
> 生成 Vue 组件的 README 文件，包含组件介绍、Props/Slots/API、示例代码等。

- **何时调用**: 当需要为新组件或更新组件的 README 时。
- **输入**: 组件名称、Props/Slots需求、数据结构（如 items）。

#### [composition-api-refactor](./composition-api-refactor/SKILL.md)
> 将 Vue2 Options API 重构为 Vue3 Composition API，提取复用逻辑，实现代码的现代化升级。

- **何时调用**: 当需要将历史 Vue2 组件迁移至 Vue3，或重构复杂组件的响应式逻辑时。
- **输入**: 原 Vue2 组件代码、重构目标规范。

#### [standard-vue-dialog-coding-style](./standard-vue-dialog-coding-style/SKILL.md)
> 生成标准弹窗组件（Head/Body/Footer），内置默认标题/宽度、遮罩不关闭、提交 loading 与回调等规范。

- **何时调用**: 当新增或重构标准业务弹窗，需要统一弹窗交互与代码结构时。
- **输入**: 弹窗标题、宽度需求、表单字段或内嵌组件信息。

#### [standard-vue-form-coding-style](./standard-vue-form-coding-style/SKILL.md)
> 生成标准化表单代码（布局/校验/字段联动/交互），仅依赖 Element UI，零项目依赖。

- **何时调用**: 当新建或重构表单页面，需要统一布局、校验、字段联动与交互时。
- **输入**: 实体信息、字段清单、布局信息、字段联动与交互约定。

#### [standard-vue-list-coding-style](./standard-vue-list-coding-style/SKILL.md)
> 标准化构建“左树右表”布局的列表页代码风格，统一左侧树状图与右侧分页列表（含查询区、表格、操作区）的联动与交互。

- **何时调用**: 当需要开发左侧为树状图、右侧为标准分页列表的复杂页面，并确保符合团队规范时。
- **输入**: 树组件数据/接口、页面业务模型、查询条件、表格列字段。

#### [e2e-test-scaffolder](./e2e-test-scaffolder/SKILL.md)
> Playwright E2E 测试脚手架 - 为 Vue 项目自动初始化 Playwright 环境并生成高质量的端到端测试代码。支持 Element UI 组件测试、自动安装依赖、配置项目等。

- **何时调用**: 当需要为 Vue2 + Element UI 项目添加端到端测试，或初始化 Playwright 测试环境时。
- **输入**: 测试场景（登录、表单、表格等）、页面路径、测试数据。

#### [unit-test-generator](./unit-test-generator/SKILL.md)
> 为 Vue 2 组件生成完整的 Jest 单元测试模板，自动安装依赖、运行测试并生成测试报告文档。

- **何时调用**: 当需要为现有或新开发的 Vue 组件编写 Jest 单元测试时。
- **输入**: Vue 2 组件代码（或文件路径）、组件语言类型（JavaScript 或 TypeScript）。

#### [optimization-vue3-code](./optimization-vue3-code/SKILL.md)
> 用于优化 Vue3 项目代码性能、提升渲染效率、减少内存占用、改善用户体验。

- **何时调用**: 当用户需要优化 Vue3 应用性能或重构低效代码时。
- **功能**: 提供组件优化、列表渲染优化、异步组件与懒加载、事件处理优化、内存管理优化、状态管理优化等多种优化技巧。

### 项目初始化与管理

#### [portal-creator](./portal-creator/SKILL.md)
> 初始化 portal 项目，基于 GitLab 基础仓库派生新项目，设置依赖并验证构建/运行。

- **何时调用**: 当用户想要创建或设置新的 portal 项目时。
- **功能**: 自动处理 GitLab Fork 流程（指导用户）、克隆代码、初始化子模块、安装依赖、验证服务与构建。

#### [trae-skill-creator](./trae-skill-creator/SKILL.md)
> 约束创建 Trae skill 的流程与目录结构（SKILL.md + examples/templates/resources）。

- **何时调用**: 当你要新增/改造任何 skill 时调用，确保按官方标准落盘。
- **功能**: 生成标准的 Skill 目录结构和模板文件。

#### [vue3-project-initialization](./vue3-project-initialization/SKILL.md)
> 规范化初始化 Vue3 项目脚手架，集成 Vite、TypeScript、Pinia、Vue Router 及基础规范配置。

- **何时调用**: 当需要从零开始搭建全新的 Vue3 业务工程时。
- **输入**: 项目名称、基础依赖选择（如路由、状态管理）。

#### [lint-config-standard](./lint-config-standard/SKILL.md)
> 一键注入团队统一的 ESLint、Prettier 和 Stylelint 配置规则，自动安装依赖并配置 VSCode 自动格式化。

- **何时调用**: 当需要为 Vue2 项目设置或更新代码 lint 和格式化规范时。
- **功能**: 注入统一的 ESLint/Prettier/Stylelint 配置、自动安装依赖、配置 VSCode 自动格式化。

#### [standard-performance-audit](./standard-performance-audit/SKILL.md)
> 分析首屏加载、资源体积与渲染性能并输出可执行优化清单（含懒加载/预加载）。

- **何时调用**: 当用户反馈首屏慢、包体积大、LCP/FCP 指标差或渲染卡顿时。
- **功能**: 审计首屏加载、资源体积与渲染性能，产出按优先级的优化清单，并提供懒加载/预加载建议与可验证指标。

#### [standard-bundle-optimization](./standard-bundle-optimization/SKILL.md)
> 识别项目大文件与重复依赖，输出分包策略与按需加载配置建议。

- **何时调用**: 当包体积过大、首屏慢、vendor 膨胀或存在重复依赖/多版本时。
- **功能**: 定位大文件/大依赖与重复依赖，给出可落地的分包与按需加载方案（含改动点、风险与验证建议），在未授权前不改动代码。

#### [standard-accessibility](./standard-accessibility/SKILL.md)
> 扫描页面可访问性问题（语义/ARIA/键盘/对比度），并给出可执行修复建议。

- **何时调用**: 当出现无障碍问题、读屏不可用、键盘不可操作或对比度不达标时。
- **功能**: 审计语义/ARIA/键盘/表单/对比度，输出按优先级的修复清单与验证方式（不启动页面）。

#### [standard-security-baseline](./standard-security-baseline/SKILL.md)
> 检查常见前端安全隐患（XSS、CSRF、依赖漏洞）并给出可执行修复清单。

- **何时调用**: 当需要安全自查、上线前检查、被扫描出 XSS/CSRF/依赖漏洞或出现相关风险反馈时。
- **功能**: 排查 XSS/CSRF/依赖漏洞，输出按风险排序的修复清单（含证据、改动点、风险与验证），在未授权前不改动代码。


### 业务特定 (QYTalent)

#### [qytalent-policy-creator](./qytalent-policy-creator/SKILL.md)
> 为 qytalent 管理端按 policy/README 约定生成新政策模块骨架（申报端+审核端+routes+models）。

- **何时调用**: 当你需要新增政策功能并遵循标准架构时。
- **功能**: 生成申报端与审核端页面骨架，补齐路由与表单 models。

#### [qytalent-request-tool](./qytalent-request-tool/SKILL.md)
> 规范在 qytalent / qytalent-website / qytalent-uniapp 页面内发起请求的写法。

- **何时调用**: 当你需要在页面/组件内新增或改造接口请求逻辑时。
- **功能**: 统一使用 `async/await + try/catch` 和 `dynamicGet/dynamicPost`。

#### [qytalent-standard-list-creator](./qytalent-standard-list-creator/SKILL.md)
> 在 QYTalent（Vue2 + Element UI）中新建或改造标准列表页。

- **何时调用**: 当用户提到列表页标准化、查询区改造、分页表格页或批量导出时。
- **功能**: 按标准模板统一查询区（grid + 展开/收起）、表格、分页、批量勾选导出与 queryParams 清洗。

---

## 如何贡献

如果你想添加新的 Skill，请使用 **[trae-skill-creator](./trae-skill-creator/SKILL.md)** 来初始化你的 Skill 目录。这能确保你的 Skill 符合团队的标准结构和规范。

1. 调用 `trae-skill-creator` Skill。
2. 按照提示输入 Skill 名称和描述。
3. 在生成的目录中完善 `SKILL.md` 和相关资源文件。
4. 提交你的更改。
