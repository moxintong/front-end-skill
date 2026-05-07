---
name: "standard-vue3-coding-style"
description: "默认遵循 Vue3 编码规范（组件命名、Composition API 与模板风格）。当你编写或改造 Vue3 组件时调用。"
---

# Vue3 编码规范（标准）

## 何时调用本技能

- 你在新增或改造 Vue3 单文件组件
- 你需要统一组件命名、Composition API 写法与模板风格

## 输入（必须提供的信息）

- 目标组件类型与用途（页面 / 业务组件 / 通用组件）
- 是否存在必须保留的历史写法或例外

## 输出（你要生成/变更的内容）

- 结构清晰、命名统一的 Vue3 组件
- 以 Composition API 为主的代码组织

## 强制规则（不可变）

- 缩进使用 2 个空格，不使用 Tab
- 组件文件名与组件名使用 PascalCase，模板引用使用 kebab-case
- props 在脚本内使用 camelCase，在模板内使用 kebab-case
- 事件命名使用 kebab-case，`v-model` 使用 `modelValue` / `update:modelValue`
- 默认使用 `<script setup>`，状态使用 `ref` / `reactive`
- 字符串使用单引号，不使用分号
- 复杂派生状态使用 `computed`，避免在模板里写复杂表达式

## 执行步骤（按顺序）

1. 明确组件职责与对外接口
2. 统一模板结构、props 与事件命名
3. 以 Composition API 组织脚本与样式

## 参考材料

- examples/input.md
- examples/output.md
- templates/component.vue
- resources/style-guide.md
- resources/checklist.md
