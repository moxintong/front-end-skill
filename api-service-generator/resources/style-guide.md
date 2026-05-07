# api-service-generator 参考约定

项目锚点：

- `qytalent-website/src/api/index.js`
- `qytalent-website/src/api/public.js`
- `qytalent-website/src/api/user.js`

稳定规律：

- 一个模块文件导出一个对象
- 请求底层统一使用 `@/submodules/public-utils/request`
- POST 常用 `QS.stringify(data)`
- 聚合入口通过 `src/api/index.js` 统一导出

落地建议：

- 先生成到 `src/api/generated`
- 稳定后再并入现有业务模块
- 对文件上传、下载流和特殊 content-type 做人工复核

