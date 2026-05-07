---
name: "standard-html-coding-style"
description: "默认遵循 HTML 编码规范（语义标签、属性与命名、缩进与格式）。当你编写或改造页面结构/模板时调用。"
---

# HTML 编码规范（标准）

## 何时调用本技能

- 你在编写或改造 HTML 结构、静态页或模板片段
- 你需要统一标签语义、属性书写与格式风格

## 输入（必须提供的信息）

- 目标文件或模板类型（纯 HTML / 模板 / 组件模板）
- 是否存在必须保留的历史写法或例外

## 输出（你要生成/变更的内容）

- 结构与语义一致的 HTML/模板代码
- 统一格式、命名与属性顺序的可读结构

## 强制规则（不可变）

- 缩进使用 2 个空格，不使用 Tab
- 标签名与属性名使用小写，class 与 id 使用 kebab-case
- 属性使用双引号包裹，布尔属性使用简写
- 使用语义化标签，避免无意义的 div 堆叠
- 同级元素对齐，子元素换行并保持层级清晰
- 自闭合元素按 HTML 规范书写，不添加 `/` 结尾

## 执行步骤（按顺序）

1. 识别当前模板类型与上下文约束
2. 统一标签语义、层级与命名
3. 规范属性书写与格式，输出最终结构

## 参考材料

- examples/input.md
- examples/output.md
- templates/structure.html
- resources/style-guide.md
- resources/checklist.md
