---
name: "unit-test-generator"
description: "为 Vue 2 组件生成完整的 Jest 单元测试模板，自动安装依赖、运行测试并生成测试报告文档"
---

# Vue 组件单元测试生成器

## 何时调用本技能

- 用户提供 Vue 2 组件代码或文件路径时
- 用户需要为现有 Vue 组件编写 Jest 单元测试时
- 用户需要为新开发的 Vue 组件生成测试骨架时
- 用户希望生成测试后自动安装依赖、运行测试并生成报告时

## 输入（必须提供的信息）

- Vue 2 组件代码（或文件路径）
- 可选：组件语言类型（JavaScript 或 TypeScript）
- 可选：是否使用 Vuex/Vue Router 等依赖

## 输出（你要生成/变更的内容）

- 完整的 Jest 单元测试文件内容（`.spec.js` 或 `.spec.ts`），存放于当前组件目录下的 `__tests__/` 目录
- 测试报告文档（`test-report.md`），存放于当前组件目录下的 `__tests__/` 目录
- 自动安装必要的测试依赖
- 自动运行测试并输出结果

## 强制规则（不可变）

- 必须使用 `@vue/test-utils` 进行组件挂载
- 测试文件必须放在 `__tests__/` 目录下，命名为 `<ComponentName>.spec.js` 或 `<ComponentName>.spec.ts`
- 必须包含中文注释解释测试意图
- 必须覆盖渲染、Props、Data、Methods、Events、Computed、Slots 等核心功能
- 生成测试文件后必须安装必要的测试依赖
- 必须运行测试并将结果写入 `__tests__/test-report.md` 文档

## 执行步骤（按顺序）

1. 分析用户提供的 Vue 组件代码结构
2. 识别组件的 Props、Data、Methods、Computed、Watch、Events、Slots
3. 根据 templates/ 中的模板生成测试文件
4. 针对识别出的组件特性定制测试用例
5. 检查并安装必要的测试依赖（如 `@vue/test-utils`、`jest`、`vue-jest`、`babel-jest`、`identity-obj-proxy` 等）
6. 配置 Jest 环境（如 `jest.config.js`、`setupTests.js` 等，如不存在则创建）
7. 运行测试并捕获测试结果
8. 使用 templates/test-report.md.template 生成测试报告文档 `__tests__/test-report.md`
9. 输出完整的测试执行总结

## 参考材料

- examples/input.md
- examples/output.md
- templates/jest-test-template.js
- templates/jest-test-template.ts
- templates/test-report.md.template
- resources/checklist.md
- resources/dependency-guide.md
