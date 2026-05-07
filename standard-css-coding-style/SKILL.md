---
name: "standard-css-coding-style"
description: "默认遵循 CSS 编码规范（命名、布局方式、属性顺序与格式）。当你编写或改造样式时调用。"
---

# CSS 编码规范（标准）

## 何时调用本技能

- 你在新增或调整页面/组件样式
- 你需要统一命名、布局与属性书写风格

## 输入（必须提供的信息）

- 目标文件类型（CSS / SCSS / Less）
- 是否存在必须保留的历史写法或例外

## 输出（你要生成/变更的内容）

- 命名与结构统一的样式代码
- 可读性与可维护性一致的样式结构

## 强制规则（不可变）

- 缩进使用 2 个空格，不使用 Tab
- 类名使用 kebab-case，推荐 BEM：`block__element--modifier`
- 布局优先使用 flex 或 grid，避免使用 `@media`，除非明确要求
- 属性顺序统一：布局与定位 → 盒模型 → 字体排版 → 视觉样式 → 动画与过渡
- 颜色值与十六进制字母使用小写，能简写时使用简写
- 禁止滥用 `!important`，仅在无法改结构的情况下使用

## 执行步骤（按顺序）

1. 识别样式范围与命名边界
2. 统一布局方案与属性顺序
3. 规范命名与格式，输出最终样式

## 参考材料

- examples/input.md
- examples/output.md
- templates/layout.css
- resources/style-guide.md
- resources/checklist.md
