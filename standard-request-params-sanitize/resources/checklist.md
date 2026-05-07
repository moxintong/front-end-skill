# standard-request-params-sanitize 检查清单

- [ ] 清洗基于对象副本执行
- [ ] 字符串统一先 `trim()`
- [ ] 查询参数删除空字符串、空数组、`undefined`
- [ ] 提交参数按约定把空字符串转 `null`
- [ ] `xxxIn` 数组统一 `join(',')`
- [ ] 数字与布尔字段使用显式字段清单转换
- [ ] 空值、空格、多选、数字场景已回归

