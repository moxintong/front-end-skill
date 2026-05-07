# 输入示例

## 示例 1：创建一个新政策模块（标准架构）

请为 `qytalent` 项目创建一个新政策模块：

- 政策中文名：新引进人才政策
- 政策目录名：policy-xyjrc
- 按 `qytalent/src/views/policy/README.md` 的标准架构生成申报端与审核端骨架
- 申报端必须包含：list/new/edit/detail
- 审核端必须包含：list/detail/dialog
- 生成 `models/policy-xyjrc/index.js` 初始化方法
- 生成 `policy-xyjrc/routes.js`，并使用规定的路由 path 模板
- 申报列表页与审核列表页必须使用分页 mixin `src/views/policy/utils/pagination.js`
- 所有请求必须 `this.$API.dynamicGet/dynamicPost` + `async/await + try/catch/finally`
- catch 的第一行必须 `console.error(error)`
- 同步更新 `qytalent/src/views/policy/README.md` 的政策索引表新增一行

## 示例 2：只生成骨架（不落业务字段）

请为 `qytalent` 项目创建一个新政策模块：

- 政策中文名：高层次人才奖励
- 政策目录名：policy-gccrcjl
- 只生成目录与空页面骨架，不添加业务字段与接口
