# 输入示例

## 示例 1：把页面内请求改造成标准写法（qytalent 管理端）

在 `person-add.vue` 中新增一个方法 `fetchAuditLogs(params)`：

- 使用 `this.$API.dynamicGet`
- 接口就近硬编码在第一个参数
- 必须 `async/await + try/catch/finally`
- `catch (error)` 第一行先 `console.error(error)`
- 失败时清空列表并给出提示

## 示例 2：新增列表请求（qytalent-website 网站端）

在某个页面中新增 `fetchList(params)`：

- 网站端没有 `dynamicGet/dynamicPost`，需要在页面内基于 `Request` 组合出同名方法
- 使用 `dynamicPost('/talentCollectionInfo.do?action=list', params)` 发请求
- 必须 `async/await + try/catch/finally`
- `catch (error)` 第一行先 `console.error(error)`

## 示例 3：新增搜索请求（qytalent-uniapp）

在页面中新增 `fetchCompanies(params)`：

- 使用 `apis.dynamicGet`
- 接口就近硬编码在第一个参数
- 必须 `async/await + try/catch/finally`
- `catch (error)` 第一行先 `console.error(error)`
