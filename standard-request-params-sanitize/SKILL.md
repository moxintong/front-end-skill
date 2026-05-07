---
name: standard-request-params-sanitize
description: 统一 qytalent、qytalent-website 的请求参数清洗，规范 trim、空字符串转 null、空值删除、数组 join 与类型转换；凡涉及 queryParams 或提交 payload 时调用。
---

# 标准请求参数清洗

## 何时调用本技能

- 在 `qytalent` 或 `qytalent-website` 新增查询参数计算逻辑时调用
- 在表单提交 payload 存在空字符串、类型错误、数组格式不一致时调用
- 在页面里出现多处手写参数清洗逻辑时调用

## 输入（必须提供的信息）

- 参数来源对象，例如 `query`、`form`、`payload`
- 当前是查询参数还是提交参数
- 需要做类型转换的字段名
- 需要做数组 join 的字段名

## 输出（你要生成/变更的内容）

- 统一参数清洗函数
- 列表页 `queryParams` 标准写法
- 提交 payload 的标准清洗写法
- 字段级转换规则说明

## 强制规则（不可变）

- 仅适用于 `qytalent`、`qytalent-website`
- 清洗必须基于对象副本，禁止直接改写原始表单
- 字符串默认先 `trim()`
- 查询参数默认删除空值
- 提交参数默认可把空字符串转 `null`
- 数字、布尔、数组转换必须显式声明字段

## 执行步骤（按顺序）

1. 区分查询参数与提交参数
2. 定义 `numberFields`、`booleanFields`、`arrayJoinFields`
3. 统一走 `sanitizeRequestParams`
4. 查询参数开启 `removeNull`
5. 回归空值、空格、多选、数字字段场景

## 参考材料

- examples/input.md
- examples/output.md
- templates/sanitize-request-params.template.js
- templates/query-params.example.js
- resources/style-guide.md
- resources/checklist.md

