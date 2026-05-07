---
name: api-service-generator
description: 根据 Swagger/OpenAPI JSON 为 qytalent、qytalent-website 生成接口定义与请求代码，保持 src/api 目录拆分与 Request 调用风格一致；凡涉及批量生成 API 模块时调用。
---

# 接口服务生成

## 何时调用本技能

- 在 `qytalent` 或 `qytalent-website` 需要根据 OpenAPI 文档批量生成接口层时调用
- 在已有 API 文件过多、手写重复成本高时调用
- 在需要先生成 `src/api/generated` 再人工并入业务模块时调用

## 输入（必须提供的信息）

- OpenAPI/Swagger JSON 文件路径
- 目标项目路径
- 输出目录
- 模块拆分规则，例如按 tag 分组

## 输出（你要生成/变更的内容）

- 批量生成脚本
- 生成后的 API 模块文件
- `src/api/index.js` 聚合导出调整说明
- 特殊接口人工处理清单

## 强制规则（不可变）

- 仅适用于 `qytalent`、`qytalent-website`
- 生成结果必须落在 `src/api` 下
- GET 请求使用 `params`
- POST/PUT/PATCH 默认使用 `QS.stringify(data)`
- 函数名优先用 `operationId`
- 生成后必须检查 `src/api/index.js`

## 执行步骤（按顺序）

1. 获取 OpenAPI JSON 文档
2. 确定输出目录与分组规则
3. 按 tag 生成 API 文件
4. 检查命名冲突与特殊接口
5. 同步聚合导出
6. 回归 2 到 3 个典型接口调用

## 参考材料

- examples/input.md
- examples/output.md
- templates/generate-openapi-services.cjs
- templates/generated-service.example.js
- resources/style-guide.md
- resources/checklist.md

