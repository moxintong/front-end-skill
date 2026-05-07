---
name: "standard-javascript-coding-style"
description: "默认遵循 JavaScript 编码规范（命名、格式与 ES6+ 语法）。当你编写或改造前端逻辑时调用。"
---

# JavaScript 编码规范（标准）

## 何时调用本技能

- 你在新增或改造前端业务逻辑
- 你需要统一命名、格式与 ES6+ 语法风格

## 输入（必须提供的信息）

- 目标文件类型（.js / .ts / 脚本片段）
- 是否存在必须保留的历史写法或例外

## 输出（你要生成/变更的内容）

- 命名、格式与语法一致的 JavaScript 代码
- 使用 ES6+ 语法的可读实现

## 强制规则（不可变）

- 缩进使用 2 个空格，不使用 Tab
- 统一使用单引号，字符串拼接优先使用模板字符串
- 禁止使用 `var`，优先 `const`，必要时使用 `let`
- 多行结构保持尾随逗号，不使用分号
- 条件判断使用 `===` / `!==`，避免隐式类型转换
- 变量/函数用 camelCase，类/构造函数用 PascalCase，常量用 UPPER_SNAKE_CASE
- 优先使用 ES6+ 语法：解构、展开、箭头函数、模块化 `import/export`

## 执行步骤（按顺序）

1. 识别当前逻辑边界与依赖
2. 统一命名与格式风格
3. 以 ES6+ 语法重写或补齐实现

## 参考材料

- examples/input.md
- examples/output.md
- templates/module.js
- resources/style-guide.md
- resources/checklist.md
