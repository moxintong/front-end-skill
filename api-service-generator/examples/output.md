输出目录：

```text
src/api/generated/
  policy.js
  user.js
  activity.js
src/api/
  index.js
scripts/
  generate-openapi-services.cjs
```

输出要点：
- 每个 tag 生成一个 API 模块
- 模块内部统一 `Request + QS.stringify`
- `src/api/index.js` 需要补齐聚合导出
- 文件上传、下载流等特殊接口单独标注人工处理

