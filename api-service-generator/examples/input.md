目标项目：qytalent-website

OpenAPI 文档：./docs/openapi.json

输出目录：src/api/generated

要求：
- 按 tag 分文件
- GET 用 `params`
- POST 用 `QS.stringify(data)`
- 生成后要能并入现有 `src/api/index.js`

