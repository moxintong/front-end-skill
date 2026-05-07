---
name: mock-server-setup
description: 为 qytalent、qytalent-website 快速搭建本地 Mock 服务，并通过 dev-config 代理拦截请求返回模拟数据；凡涉及前后端并行开发、接口未完成联调时调用。
---

# 本地 Mock 服务搭建

## 何时调用本技能

- 在 `qytalent` 或 `qytalent-website` 后端接口未完成时调用
- 在前后端并行开发、页面自测、演示环境数据准备时调用
- 在不想改页面请求代码、只想通过代理切换本地数据源时调用

## 输入（必须提供的信息）

- 需要 Mock 的接口前缀
- 目标项目路径
- 本地 Mock 端口
- 需要模拟的数据结构与响应示例

## 输出（你要生成/变更的内容）

- 本地 Mock 服务脚本
- Mock 路由配置文件
- `dev-config/dev-server-config.js` 代理切换片段
- Mock 数据结构约定

## 强制规则（不可变）

- 仅适用于 `qytalent`、`qytalent-website`
- Mock 仅影响本地开发环境
- 优先通过 `dev-config/dev-server-config.js` 代理切换，不改页面请求 URL
- Mock 响应必须保持真实接口的 `code/message/data` 结构
- 同一业务页面相关接口应统一走同一套 Mock 服务

## 执行步骤（按顺序）

1. 确认需要 Mock 的接口前缀
2. 启动本地 Mock 服务
3. 修改 `dev-config/dev-server-config.js` 代理目标
4. 编写 Mock 路由与返回数据
5. 页面联调完成后恢复真实代理

## 参考材料

- examples/input.md
- examples/output.md
- templates/mock-server.cjs
- templates/mock-routes.js
- templates/dev-server-proxy.snippet.js
- resources/style-guide.md
- resources/checklist.md

