---
name: "qytalent-request-tool"
description: "规范在 qytalent / qytalent-website / qytalent-uniapp 页面内发起请求的写法：必须 async/await + try/catch，使用 dynamicGet/dynamicPost，接口在调用处就近硬编码，catch 先 console.error(error) 再处理。"
---

# QYTalent 请求发送规范（Skill 示例）

## 目标

把“页面内发请求”的写法统一成可读、可控、可排查的模式：逻辑内聚、错误可追踪、状态可恢复。

## 何时调用本技能

- 你需要在页面/组件内新增或改造接口请求逻辑
- 你需要把 `.then/.catch` 改成 `async/await + try/catch`
- 你需要统一 `dynamicGet/dynamicPost` 调用方式与错误处理

## 适用项目与调用入口

- `qytalent`（管理端）：`this.$API.dynamicGet / this.$API.dynamicPost`
- `qytalent-uniapp`：`import apis from '/src/api'` 后 `apis.dynamicGet / apis.dynamicPost`
- `qytalent-website`：项目内无内置 `dynamicGet/dynamicPost`，在页面内基于 `Request` 组合出同名方法再用

## 强制规则（不可变）

- 必须使用 `async/await` + `try/catch/finally`
- 必须使用 `dynamicGet/dynamicPost`
- 接口路径（含 action/query）必须在调用处就近硬编码，不要统一放到某个 `/apis` 目录
- `catch (error)` 内第一行必须原封不动执行 `console.error(error)`
- 有 loading 状态必须用 `finally` 归位

## 输出要求（写代码时必须满足）

- 同一段业务逻辑（触发、请求、成功处理、失败兜底、状态归位）放在同一个方法内
- 页面侧在 `try` 内把非成功响应主动 `throw`，确保失败统一走 `catch`

## 参考材料

- 输入/输出示例：`examples/input.md`、`examples/output.md`
- 可复用模板片段：`templates/*.md`
- 请求返回差异与注意点：`resources/style-guide.md`
