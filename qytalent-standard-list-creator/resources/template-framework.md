# 标准模板框架（QYTalent 列表页）

标准模板文件：

- `qytalent/src/views/policy/policy-bshcyzz/audit/list/index.vue`

## 模板锚点（便于快速定位）

- 查询区左右布局 + 三列 grid + 展开收起：模板顶部 `template`（约 `#L1` 到 `#L230`）
- 表格区骨架（操作栏、表格、分页）：约 `#L233` 到 `#L403`
- `query`、`expanded`、列表状态：约 `#L467` 到 `#L627`
- `queryParams` 清洗与转换：约 `#L671` 到 `#L729`
- `mounted` 初始化列表与列配置：约 `#L732` 到 `#L749`
- `fetchList / handleSearch / handleReset / toggleExpand`：约 `#L751` 到 `#L833`
- `handleExport / toggleSelectAll / clearSelection`：约 `#L1013` 到 `#L1083`

## 标准结构（模板抽象）

### 1) 查询区（Search Card）

- 外层白卡容器（圆角、内边距）
- 一行左右布局：
  - 左侧：筛选区域（`el-form` 或同等结构）
  - 右侧：按钮区域
- 左侧筛选区域内部：
  - 三列固定宽度 grid
  - `expanded=false` 时截断为单行
  - `expanded=true` 时显示全部
  - 展开时在 grid 下方显示 `查询/重置`
- 右侧按钮区：
  - 收起态：`查询/重置/更多筛选`
  - 展开态：仅 `收起更多筛选`

### 2) 过滤标签区（可选）

- 位于查询区下方（同一白卡内）
- 常见为 `el-radio-group` / `el-tabs`
- 变更后触发：重置分页并重新查询

### 3) 表格区（List Card）

- 顶部状态与操作栏
  - 左侧：已勾选数量、全选当前查询结果入口
  - 右侧：业务按钮、导入导出、`TableColumnConfig`
- 表格主体
  - `el-table` + 勾选列
  - 动态列配置（`displayColumns`）
  - 固定操作列
- 分页区
  - 靠右展示
  - 使用统一分页状态/分页 mixin（如果项目已有）

## 数据流与方法命名建议

### data / computed

- `query`: 查询表单默认值（重置时直接复位）
- `expanded`: 查询区展开状态（默认 `false`）
- `columns` / `displayColumns`
- `tableData`, `loading`
- `selectedRows`, `selectAll`, `exportLoading`
- `queryParams`（computed）：
  - 日期范围拆分成 `Start/End`
  - 多选数组转接口需要的字符串
  - 删除空字符串、`null`、`undefined`

### 查询字段后缀语义（QYTalent 项目约定）

- `...In`
  - UI：多选下拉（`el-select` + `multiple` + `collapse-tags` + `clearable`，按页面需要决定是否 `filterable`）
  - `query` 默认值：`[]`
  - `queryParams`：`Array.isArray(params.xxxIn)` 时使用 `params.xxxIn.join(',')`
  - 空值处理：空数组时删除该参数
- `...Like`
  - UI：输入框（`el-input`）
  - 含义：模糊搜索
  - `query` 默认值：`''`
- 例外处理
  - 如后端要求 `...In` 传布尔/字符串但仍使用单选 UI，必须在页面注释或交付说明写明原因，避免后续被“按约定”改坏

### methods（最小集合）

- `fetchList()`: 拉列表，处理 loading、异常提示、数据预处理
- `handleSearch()`: 重置分页 + `fetchList()`
- `handleReset()`: 重置 `query` + 重置分页 + `fetchList()`
- `toggleExpand()`: 切换查询区展开状态
- `onPaginationChange()` / `onPageChange()` / `onSizeChange()`
- `handleSelectionChange()`: 维护 `selectedRows` 与 `selectAll`
- `toggleSelectAll() / clearSelection() / selectCurrentPageRows()`
- `handleExport()`: 支持“导出选中”与“导出当前查询条件全部”

## 改造旧页面时的执行顺序（建议）

1. 锁定不变项：接口地址、参数名、路由、业务按钮行为。
2. 抽出查询区结构：先完成左右布局和 `expanded` 交互。
3. 补齐 `query` 默认值与 `queryParams` 清洗（不要改接口字段名）。
4. 对齐表格区骨架：操作栏、勾选、列配置、分页。
5. 最后做样式微调（间距/宽度/滚动/对齐）。

## 常见返工点（重点避免）

- 把查询按钮做成“永远居右”，导致展开态位置不符合预期。
- 只改了查询区样式，没有同步 `reset` 和 `query` 默认值。
- 新增筛选字段时只加了 UI，没有加入 `query` 默认值或 `queryParams`。
- `...In` 字段误用单选/字符串默认值，导致后端接收格式不一致。
- `...Like` 字段误用下拉，导致模糊搜索语义丢失。
- 用表格展示字段名推断查询字段时，忽略后端已有特殊字段命名。
- 展开收起后按钮重复显示（左右都显示查询/重置）。

## 验收清单（交付前自检）

- 收起态：只显示首行筛选项，右侧有 `查询/重置/更多筛选`
- 展开态：右侧仅 `收起更多筛选`，左侧 grid 下方有 `查询/重置`
- 查询、重置、分页切换均触发正确接口
- `queryParams` 不包含空值脏参数
- 导出逻辑区分“选中导出”和“当前查询条件导出”
- 未误改接口参数名/枚举值（如有改动已在说明中写清）

## 需求沟通模板（可直接复用）

当用户要求改列表页查询区时，优先把结构写成“状态矩阵”：

- 收起态：左侧显示什么；右侧显示什么
- 展开态：左侧显示什么；右侧显示什么
- 明确“参考页面仅参考哪些内容（交互/布局/样式），不参考哪些内容（按钮位置/字段）”

