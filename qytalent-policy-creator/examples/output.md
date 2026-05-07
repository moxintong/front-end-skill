# 输出示例

## 示例 1：新引进人才政策（policy-xyjrc）

创建文件结构：

```plaintext
qytalent/src/views/policy/
  models/
    policy-xyjrc/
      index.js
  policy-xyjrc/
    apply/
      list/index.vue
      new/index.vue
      edit/index.vue
      detail/index.vue
    audit/
      list/index.vue
      detail/index.vue
      AuditDialog.vue
    components/
    routes.js
```

新增路由（`policy-xyjrc/routes.js`）包含：

```js
export default [
  {
    path: '/policy/xyjrc/list',
    name: 'policy-xyjrc-list',
    component: () => import('./apply/list/index.vue'),
    meta: { title: '新引进人才政策申请列表' },
  },
  {
    path: '/policy/xyjrc/new',
    name: 'policy-xyjrc-new',
    component: () => import('./apply/new/index.vue'),
    meta: { title: '新引进人才政策新增申请' },
  },
  {
    path: '/policy/xyjrc/:id',
    name: 'policy-xyjrc-detail',
    component: () => import('./apply/detail/index.vue'),
    meta: { title: '新引进人才政策申请详情' },
  },
  {
    path: '/policy/xyjrc/:id/edit',
    name: 'policy-xyjrc-edit',
    component: () => import('./apply/edit/index.vue'),
    meta: { title: '新引进人才政策编辑申请' },
  },
  {
    path: '/policy/xyjrc/audit/list',
    name: 'policy-xyjrc-audit-list',
    component: () => import('./audit/list/index.vue'),
    meta: { title: '新引进人才政策审核列表' },
  },
  {
    path: '/policy/xyjrc/audit/:id',
    name: 'policy-xyjrc-audit-detail',
    component: () => import('./audit/detail/index.vue'),
    meta: { title: '新引进人才政策审核详情' },
  },
]
```

更新 `policy/README.md` 的政策索引表新增一行（示例）：

```plaintext
| 新引进人才政策 | policy-xyjrc | 2026-01 |
```
