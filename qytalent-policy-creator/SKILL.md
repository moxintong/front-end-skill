---
name: "qytalent-policy-creator"
description: "为 qytalent 管理端按 policy/README 约定生成新政策模块骨架（申报端+审核端+routes+models）。当你需要新增政策功能并遵循标准架构时调用。"
---

# qytalent 新政策模块脚手架（申报端 + 审核端）

## 何时调用本技能

- 你要在 `qytalent/src/views/policy` 下新增一条政策功能
- 你希望按既定标准架构一次性生成申报端与审核端页面骨架，并补齐路由与表单 models
- 你希望同时更新政策索引（`policy/README.md`）

## 输入（你必须提供的信息）

- 政策中文名：例如 `新引进人才政策`
- 政策目录名：例如 `policy-xyjrc`（政策拼音首字母）
- 路由标题前缀：通常等于政策中文名（用于 `meta.title`）

## 目标结构（必须生成）

在 `qytalent/src/views/policy` 内创建以下结构：

```plaintext
policy/
  models/
    policy-<policy>/
      index.js
  policy-<policy>/
    apply/
      list/
        index.vue
      new/
        index.vue
      edit/
        index.vue
      detail/
        index.vue
    audit/
      list/
        index.vue
      detail/
        index.vue
      <PolicyAuditDialog>.vue
    components/
    routes.js
```

约束：

- 申报端必须包含 `list/new/edit/detail`
- 审核端必须包含 `list/detail/dialog`
- 路由文件名必须为 `routes.js`，否则不会被自动扫描注册

## 路由规则（必须遵守）

路由路径模板：

```plaintext
/policy/<policy>/list        # 申报列表
/policy/<policy>/new         # 申报新增
/policy/<policy>/:id         # 申报详情
/policy/<policy>/:id/edit    # 申报编辑
/policy/<policy>/audit/list  # 审核列表
/policy/<policy>/audit/:id   # 审核详情
```

## 请求规则（必须遵守）

- 所有请求必须使用 `this.$API.dynamicGet` 或 `this.$API.dynamicPost`
- 必须使用 `async/await + try/catch/finally`
- `try` 内必须先判断 `res.code !== '0'`，不等于字符串 `0` 时 `throw new Error(res.message)`，让失败统一进入 `catch`
- `catch (error)` 内必须先原封不动 `console.error(error)` 再做 `this.$message.error(...)` 等 UI 兜底

## 列表分页规则（必须遵守）

- 列表页必须 mixin：`src/views/policy/utils/pagination.js`
- `<el-pagination>` 必须 `v-bind="paginationProps"`，并监听 `@current-change="onPageChange"`、`@size-change="onSizeChange"`
- 页面实现 `onPaginationChange` 触发列表刷新，请求参数必须包含 `...this.pagination`

## 输出（你要生成的文件）

- 参考输入/输出：`examples/input.md`、`examples/output.md`
- 可复用文件模板：`templates/*`
- 规范与检查清单：`resources/*`
