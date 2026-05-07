export default [
  {
    path: '/policy/<policy>/list',
    name: 'policy-<policy>-list',
    component: () => import('./apply/list/index.vue'),
    meta: { title: '<title>申请列表' },
  },
  {
    path: '/policy/<policy>/new',
    name: 'policy-<policy>-new',
    component: () => import('./apply/new/index.vue'),
    meta: { title: '<title>新增申请' },
  },
  {
    path: '/policy/<policy>/:id',
    name: 'policy-<policy>-detail',
    component: () => import('./apply/detail/index.vue'),
    meta: { title: '<title>申请详情' },
  },
  {
    path: '/policy/<policy>/:id/edit',
    name: 'policy-<policy>-edit',
    component: () => import('./apply/edit/index.vue'),
    meta: { title: '<title>编辑申请' },
  },
  {
    path: '/policy/<policy>/audit/list',
    name: 'policy-<policy>-audit-list',
    component: () => import('./audit/list/index.vue'),
    meta: { title: '<title>审核列表' },
  },
  {
    path: '/policy/<policy>/audit/:id',
    name: 'policy-<policy>-audit-detail',
    component: () => import('./audit/detail/index.vue'),
    meta: { title: '<title>审核详情' },
  },
]
