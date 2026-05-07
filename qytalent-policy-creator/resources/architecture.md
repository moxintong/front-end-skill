# 标准架构说明（申报端 + 审核端）

## 模块边界

- `apply/`：申报端页面，负责用户侧提交与查看
- `audit/`：审核端页面，负责审核列表、审核详情与审核动作
- `components/`：仅当前政策专用组件
- `models/`：政策表单字段与初始化方法，供 new/edit/detail 复用

## 为什么 routes.js 文件名不可变

政策路由由 `src/router/policy-routes.js` 自动扫描聚合，只会加载命名为 `routes.js` 的文件。

## 列表为什么必须使用 pagination mixin

分页状态、分页 props 与分页事件方法已在 `src/views/policy/utils/pagination.js` 统一封装，保持所有政策列表页一致的交互与参数传递。
