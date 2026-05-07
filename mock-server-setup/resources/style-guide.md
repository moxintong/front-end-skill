# mock-server-setup 参考约定

项目锚点：

- `qytalent/vue.config.js`
- `qytalent-website/vue.config.js`
- `qytalent/dev-config/dev-server-config.js`
- `qytalent-website/dev-config/dev-server-config.js`

现状结论：

- 两个项目都会合并 `dev-config/dev-server-config.js`
- 开发代理是接入 Mock 的最佳入口
- 不需要改页面请求代码或主 webpack 配置

推荐落地：

- 本地启动一个轻量 Node Mock 服务
- 让 `/nsrc` 等代理前缀指向本地端口
- 响应结构保持真实后端一致

