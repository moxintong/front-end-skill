输出目录：

```text
check-policy/
  index.vue
  utils/
    sanitize-request-params.js
```

输出要点：
- 查询参数统一删除空字符串、空数组与 `undefined`
- 表单提交参数可将空字符串转为 `null`
- `statusIn` 等数组参数统一 `join(',')`
- 数字与布尔字段使用显式字段清单转换

