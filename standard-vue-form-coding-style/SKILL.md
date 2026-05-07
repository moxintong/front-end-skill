name: "standard-vue-form-coding-style"
description: "生成标准化表单代码（布局/校验/字段联动/交互）。在新建或重构表单页面、需要统一风格与规则时调用。"
---

# 标准化表单代码生成器（Vue2 + Element UI｜零业务依赖）

面向通用项目生成标准化表单代码，统一布局结构、校验规则、字段联动与交互约束，仅依赖 Element UI，不依赖任何项目自定义组件或工具。

## 何时调用
- 新建或重构表单页面，需要统一布局、校验、交互
- 引入字段联动和复杂校验需要标准化落地
- 需要快速搭建可落地、可扩展、零项目依赖的表单骨架

## 输入
- 实体信息：实体名、页面标题、提交接口
- 字段清单：字段键、标签、类型、占位、校验、选项来源
- 布局信息：每行列数、表单分区标题
- 字段联动：驱动字段、被影响字段、变更逻辑
- 交互约定：提交、重置、初始化、详情回显、文件处理
- 网络层对接：HTTP 客户端或请求函数（如 axios 实例/自定义 request），上传 action

详见 examples/input.md。

## 输出
- 标准 Vue SFC 表单页面骨架（模板、脚本、样式）
- 校验规则对象与 prop 绑定
- 字段联动 methods 与必要 watcher
- 提交与详情获取的 API 占位（可对接任意 HTTP 客户端）

生成结构示例见 examples/output.md，可直接使用 templates/form.vue.template 作为起点。

## 强制规则
- 使用 el-form + el-form-item，容器与样式类名保持通用、可自定义
- 表单分区使用通用结构（如 el-divider/标题元素），字段容器采用简洁栅格/行布局
- 校验写入 rules 对象，并与 prop 对齐；validate-on-rule-change 设为 false
- 字段联动集中在 methods 中，按需最小 watcher
- 提交统一走 this.$refs.form.validate 校验后再调用 API
- 文件上传使用 Element UI el-upload 或自定义上传，文件清单与提交结构保持可配置
- 不依赖任何项目内自定义组件/工具函数

## 统一样式规范（已内置于模板）
- 操作区按钮位于表单底部靠右排列（.form-actions）
- 表单项垂直间距 20px，错误提示自然流展示不遮挡后续行
- 常见控件统一 100% 宽度：el-input、el-select、el-textarea、el-date-picker
- 错误提示定位为静态，增加 4px 顶部间距，行高 1.2

## 使用步骤
1. 根据 examples/input.md 准备字段与联动信息
2. 复制 templates/form.vue.template 到目标路径
3. 替换组件名、标题、接口与字段配置
4. 对接 HTTP 客户端与上传 action，占位符替换为项目实现
5. 按需补充表格、弹窗、上传等可选片段

## 参考资料
- 示例输入：examples/input.md
- 示例输出：examples/output.md
- 表单模板：templates/form.vue.template
- 规范与检查清单：resources/checklist.md
