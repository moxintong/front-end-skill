---
name: standard-permission-guard
description: 统一 qytalent、qytalent-website 的页面级与按钮级权限守卫，生成 v-permission 指令、权限判断工具和无权限提示组件；凡涉及路由权限、按钮显隐、只读降级时调用。
---

# 标准权限守卫

## 何时调用本技能

- 在 `qytalent` 或 `qytalent-website` 新增页面权限控制时调用
- 在按钮权限显隐、只读降级、无权限提示治理时调用
- 在项目缺少统一 `v-permission` 指令时调用

## 输入（必须提供的信息）

- 目标页面路径与按钮操作清单
- 页面权限来源与按钮权限来源
- 无权限时是隐藏、禁用还是展示整页提示
- 当前项目可用的权限数据结构

## 输出（你要生成/变更的内容）

- 页面级权限判断工具
- 按钮级 `v-permission` 指令
- `NoPermission` 无权限提示组件
- 权限来源说明与落地约束

## 强制规则（不可变）

- 仅适用于 `qytalent`、`qytalent-website`
- 页面级权限优先复用门户菜单数据
- 按钮级权限统一使用 `v-permission`
- 页面无权限展示整页提示，按钮无权限默认隐藏
- 指令必须支持单权限和多权限
- 若暂时没有后端按钮权限字段，必须注明当前权限来源

## 执行步骤（按顺序）

1. 确认页面权限来自菜单路径还是显式 permissionKey
2. 确认按钮权限来源，优先 Vuex 或全局集合
3. 实现权限工具函数
4. 注册 `v-permission` 指令
5. 页面级接入 `NoPermission`
6. 回归页面无权限、按钮无权限、只读降级场景

## 参考材料

- examples/input.md
- examples/output.md
- templates/permission-utils.template.js
- templates/v-permission.directive.js
- templates/no-permission.vue
- resources/style-guide.md
- resources/checklist.md

