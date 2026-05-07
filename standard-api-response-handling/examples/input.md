目标项目：qytalent

页面路径：src/views/base-management/base-report-record-detail-list.vue

问题描述：
- 页面里手动判断 `res.code !== '0'`
- `data` 结构可能是 `content/list/array`
- 请求失败后要统一提示“查询失败”
- loading 必须在异常时也能恢复

