# standard-request-params-sanitize 参考约定

项目锚点：

- `.trae/skills/website-list-page-standard/templates/standard-list-page.vue`
- `qytalent/src/views/base-management/project-list.vue`
- `qytalent/src/views/policy/policy-shbtjzsq/audit/list/index.vue`

稳定规律：

- `queryParams` 基于 `query` 副本生成
- 删除空字符串、空数组、`null`、`undefined`
- `xxxIn` 数组转为英文逗号拼接字符串
- 输入层大量使用 `v-model.trim`

复杂表单可参考：

- `qytalent/src/views/base-management/report-form.vue`

