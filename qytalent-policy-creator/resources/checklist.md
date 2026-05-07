# 新政策模块落地清单

## 命名与目录

- 政策目录：`policy-<policy>`，其中 `<policy>` 为政策拼音首字母
- 模型目录：`models/policy-<policy>/index.js`
- 路由文件：`policy-<policy>/routes.js`（文件名不可变）

## 申报端（apply）

- 必须存在：`list/new/edit/detail`
- list 页必须使用分页 mixin，列表请求参数必须包含 `...this.pagination`

## 审核端（audit）

- 必须存在：`list/detail/dialog`
- dialog 组件放在 `policy-<policy>/audit/` 目录下

## 路由与注册

- 路由只能放在 `policy-<policy>/routes.js`
- 不需要、也禁止在 `src/router/index.js` 单独注册

## 请求与错误处理

- `this.$API.dynamicGet/dynamicPost`
- `async/await + try/catch/finally`
- `try` 内 `res.code !== '0'` 必须 `throw new Error(res.message)`
- `catch (error)` 第一行必须 `console.error(error)`

## README 索引

- 更新 `qytalent/src/views/policy/README.md` 的“政策索引”表新增一行
