# standard-api-response-handling 参考约定

项目现状：

- `qytalent/src/service/request/request.js`
- `qytalent-website/src/service/request/request.js`

说明：

- 请求拦截器负责 baseUrl、登录态和 HTTP 级错误
- 页面层仍需自行判断 `res.code/message/data`

推荐锚点：

- `qytalent/src/views/base-management/base-report-record-detail-list.vue`

稳定规律：

- 先设置 `loading = true`
- `try` 中发请求并判断 `res.code`
- `catch` 中统一提示
- `finally` 中恢复 loading

