---
name: standard-theme-tokens
description: 生成并管理Design Tokens（颜色/间距/圆角/阴影/排版）。当需要统一主题变量、导出CSS Variables与Typography工具类及Mixin时调用。
---

# standard-theme-tokens

面向 Vue 2 + Element UI 项目的 Design Tokens 管理技能。支持以 SCSS 定义统一的主题变量，自动导出为 CSS Variables，并生成字号、行高、字重的排版工具类与 Mixin。

## 何时调用本技能

- 需要统一管理颜色、间距、圆角、阴影、排版等主题变量
- 需要从 SCSS Tokens 生成 :root 级 CSS Variables 以供组件全局使用
- 需要快速为页面/组件应用排版工具类与 Mixin

## 输出（Output）

创建并补齐以下内容：
1. Tokens 模板：`templates/tokens.scss`
2. API 文档：`resources/api-reference.md`
3. 使用示例：`examples/usage.md`

## 约束与规范

1. 变量命名采用 kebab-case，CSS Variables 以 `--` 开头
2. Tokens 覆盖颜色、背景、文本、间距、圆角、阴影、排版
3. 自动生成 `.typ-*` 与 `.fw-*` 工具类，提供 `@mixin typ()` 与 `@mixin fw()` 等
4. 严禁在源码中添加注释

## 引用资源

- API 文档：[resources/api-reference.md](resources/api-reference.md)
- 使用示例：[examples/usage.md](examples/usage.md)
- Tokens 模板：[templates/tokens.scss](templates/tokens.scss)

