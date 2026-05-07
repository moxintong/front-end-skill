用户：把 `qytalent/src/views/policy/<policy>/audit/list/index.vue` 改造成标准列表页，要求：

- 查询区按三列固定宽度 grid 排列，默认收起只显示一行
- 收起态右侧按钮：查询 / 重置 / 更多筛选
- 展开态右侧按钮：仅收起更多筛选；查询 / 重置移动到左侧 grid 下方
- `queryParams` 需要剔除空值，`...In` 数组参数用英文逗号 join
- 列表含分页、勾选、多选导出与当前查询条件全量导出

