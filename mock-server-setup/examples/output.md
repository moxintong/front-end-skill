输出目录：

```text
scripts/mock/
  mock-server.cjs
  mock-routes.js
dev-config/
  dev-server-config.js
```

输出要点：
- 页面请求仍保持原有 URL
- 通过 `dev-config` 代理把 `/nsrc` 指向本地 Mock 服务
- Mock 响应结构保持 `code/message/data`
- 联调结束后只需恢复代理 target

