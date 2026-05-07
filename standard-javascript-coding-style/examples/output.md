# 输出示例

产出符合 ES6+ 语法与命名规范的代码。

```javascript
const buildParams = ({ page = 1, pageSize = 10, ...rest } = {}) => ({
  page,
  pageSize,
  ...rest,
})

const fetchList = async (params = {}) => {
  const payload = buildParams(params)
  return payload
}

export { buildParams, fetchList }
```
