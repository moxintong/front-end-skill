# standard-loading-and-error-state 参考约定

项目锚点：

- `qytalent-website/src/views/loading/index.vue`
- `qytalent/src/views/not-found.vue`
- `qytalent/src/views/base-management/base-report-record-detail-list.vue`

稳定规律：

- 列表页常用 `getEmptyText()` 返回“加载中 / 暂无数据”
- 管理端已有 `404.png` 与 `cloud.png` 资源
- 首屏 loading 与业务列表 loading 应分层处理

推荐落地：

- 区块级用 `StateContainer`
- 页面级错误用 `PageError`
- 数据状态统一收敛为四态

