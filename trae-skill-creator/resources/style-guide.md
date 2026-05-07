# 写作风格与组织约定

## 组织原则

- `SKILL.md` 负责“指令”，而不是“手册大全”
- 示例放 `examples/`，模板放 `templates/`，参考资料放 `resources/`
- 拆分优先于堆叠：宁可多一个文件，也不要把核心指令淹没在长内容里

## 命名建议

- `skill-name` 使用小写 + 短横线：`kebab-case`
- 模板文件名用“用途”表达：例如 `routes.js`、`models.index.js`、`request.template.md`

## 描述字段（description）规范

必须同时包含：

- 做什么（skill 的能力）
- 何时调用（触发条件）

示例：

- “生成 X 并统一 Y。当用户要新增/改造 Z 时调用。”

## 不建议做的事

- 在 `SKILL.md` 里放完整大段代码（转移到 `templates/`）
- 在 `SKILL.md` 里放多组输入输出对照（转移到 `examples/`）
- 使用模糊的触发条件（例如“需要帮助时调用”）
