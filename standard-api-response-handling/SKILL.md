---
name: standard-api-response-handling
description: 统一 qytalent、qytalent-website 的接口响应处理，规范 code/message/data 解析、失败兜底与 loading finally 归位；凡涉及列表、详情、保存、提交请求时调用。
---

# 标准接口响应处理

## 何时调用本技能

- 在 `qytalent` 或 `qytalent-website` 新增列表、详情、保存、提交请求时调用
- 在页面里存在重复 `res.code` 判断、错误提示不一致时调用
- 在请求失败后 loading 未恢复、空数据兜底混乱时调用

## 输入（必须提供的信息）

- 目标页面或模块路径
- 接口 URL、方法类型与响应结构
- 成功文案、失败文案与默认数据形态
- loading 状态字段名

## 输出（你要生成/变更的内容）

- 统一的响应解析函数
- 统一的 loading 包装函数
- 页面内标准 `try/catch/finally` 请求写法
- 列表/详情默认数据兜底逻辑

## 强制规则（不可变）

- 仅适用于 `qytalent`、`qytalent-website`
- 业务成功默认以 `res.code === '0'` 为准，并兼容少量页面的 `res.success === true`
- `message` 为空时必须回退到调用方兜底文案
- `data` 缺失时必须按场景提供默认值
- 带 loading 的异步请求必须通过统一包装执行
- `catch (error)` 第一行必须 `console.error(error)`
- 状态释放必须写在 `finally`

## 执行步骤（按顺序）

1. 确认当前请求属于列表、详情、保存还是提交
2. 定义 `fallbackMessage`、`defaultData` 与 loading 字段
3. 使用统一 `unwrapApiResponse` 解析响应
4. 使用统一 `withLoading` 包装异步任务
5. 回归成功、业务失败、网络失败与空数据场景

## 参考材料

- examples/input.md
- examples/output.md
- templates/response-handler.template.js
- templates/page-request.example.vue
- resources/style-guide.md
- resources/checklist.md

