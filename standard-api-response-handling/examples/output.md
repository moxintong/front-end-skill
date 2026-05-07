输出目录：

```text
base-report-record-detail-list/
  index.vue
  utils/
    response-handler.js
```

输出要点：
- 页面请求统一通过 `withLoading(vm, 'loading', task)` 执行
- 业务响应统一通过 `unwrapApiResponse(res, options)` 解析
- 列表数据统一兼容 `content/list/array`
- 失败时统一走兜底文案，loading 在 finally 中恢复

