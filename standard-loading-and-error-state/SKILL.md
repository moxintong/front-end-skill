---
name: standard-loading-and-error-state
description: 统一 qytalent、qytalent-website 的 Loading、Empty 与 Error 状态展示，规范骨架屏、空状态和错误重试交互；凡涉及列表、详情、首屏加载或区块异常时调用。
---

# 标准加载与异常状态

## 何时调用本技能

- 在 `qytalent` 或 `qytalent-website` 新增列表页、详情页状态展示时调用
- 在页面首屏加载、空状态、错误态交互不统一时调用
- 在存在“加载中直接闪出暂无数据”问题时调用

## 输入（必须提供的信息）

- 页面或区块路径
- 数据结构与空数据判定方式
- 错误态是否需要整页展示
- 重试动作入口

## 输出（你要生成/变更的内容）

- 统一四态容器组件
- 页面级错误缺省页组件
- 列表或详情页状态切换逻辑
- 状态判断约定

## 强制规则（不可变）

- 仅适用于 `qytalent`、`qytalent-website`
- 状态必须收敛为 `loading / error / empty / normal`
- loading 结束前不能直接展示“暂无数据”
- error 态必须带重试入口
- 状态组件只负责展示，重试通过事件回抛

## 执行步骤（按顺序）

1. 在页面内声明状态字段
2. 用统一请求逻辑驱动状态切换
3. 区块外层包 `StateContainer`
4. 全页异常接入 `PageError`
5. 回归 loading、empty、error、normal 四态

## 参考材料

- examples/input.md
- examples/output.md
- templates/state-container.vue
- templates/page-error.vue
- resources/style-guide.md
- resources/checklist.md

