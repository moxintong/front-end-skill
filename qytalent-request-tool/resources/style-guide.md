# 补充说明（返回结构与错误处理差异）

## 为什么页面侧要主动 throw

为了让失败逻辑统一走 `catch`，页面侧需要在 `try` 内把“非成功响应”转换为异常：

- `qytalent` / `qytalent-website`：请求封装通常会直接返回 `res`，并不因为 `res.code !== '0'` 自动 reject
- `qytalent-uniapp`：请求封装会在 `code != 0` 时 reject，因此业务侧更多拿到的是 error

## catch 的最低要求

- 第一行：`console.error(error)`，不改写、不包装、不丢字段
- 再做：清空/回滚 UI 状态、toast/message、兜底文案等

## 状态归位建议

- 有 loading/submitting 一律用 `finally` 归位
- 不要在 `catch` 里写 return 提前退出导致状态无法归位
