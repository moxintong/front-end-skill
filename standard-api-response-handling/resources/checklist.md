# standard-api-response-handling 检查清单

- [ ] 业务成功统一判断 `res.code === '0'` 或兼容 `res.success === true`
- [ ] `message` 缺失时有兜底文案
- [ ] `data` 缺失时有默认值
- [ ] 带 loading 的请求统一走包装函数
- [ ] `catch (error)` 第一行是 `console.error(error)`
- [ ] `finally` 中恢复 loading
- [ ] 成功、业务失败、网络失败、空数据场景都已回归

