---
name: standard-vue-table-coding-style
description: 标准化构建 Vue2 列表页：查询区、右侧按钮、展开/收起、操作区左右、表格含图片预览。用户提到标准表格页/查询区布局/图片预览时调用。
---

# standard-vue-table-coding-style

基于 Vue 2 + Element UI 的标准化列表页编码风格与模板，统一查询区布局、操作区规范与表格图片预览能力。

## 何时调用本技能

- 在页面中需要快速落地“标准列表页”的场景
- 需要统一“查询区列数可配置 + 右侧按钮 + 展开/收起”交互
- 需要标准“操作区左统计右操作”布局
- 表格中需要图片预览能力

## 与统一模板对齐的关键要点

- 统一列配置：使用“列配置数组 + 可展示列”模式（`columns`/`displayColumns`），支持按类型渲染单元格、右侧操作列、及列显示设置
- 行操作区：顶部操作条左侧展示总量与已选数量，右侧为操作按钮组；行内右侧固定“操作”列，超过 3-4 个动作采用“更多”收起
- 分页器位置：表格下方靠右展示，布局使用 `total, prev, pager, next, sizes, jumper`，查询或重置时重置到第一页
- 筛选栏交互：收起态右侧显示“查询/重置/更多筛选”，展开态右侧仅“收起更多筛选”，查询/重置移动到左侧条件下方；必要时支持即时搜索

## 实现要点

- 查询区（固定三列）
  - 模板内固定 `repeat(3, 300px)`，无需额外配置
  - 收起态右侧显示“查询/重置/更多筛选”，展开态右侧仅“收起更多筛选”；展开时“查询/重置”移动至左侧条件下方
  - 即时搜索：选择类或日期类变更后触发 `handleImmediateSearch`
- 查询参数清洗
  - 多选数组参数（如 `statusIn`）转为英文逗号字符串
  - 日期范围（`dateRange`）拆分为 `startDate` 与 `endDate`
  - 统一合并分页参数 `page` 与 `limit`
- 列配置渲染
  - 使用 `columns` + `displayColumns` 控制显示与渲染逻辑
  - 单元格类型支持 `type: 'link' | 'result'`，可扩展更多类型
- 操作列
  - 表格右侧固定“操作”列，提供“查看/编辑”与“更多”下拉动作
  - 通过 `moreRowActions` 收纳溢出操作，点击 `handleRowMoreAction`
- 分页器
  - 表格下方右对齐，变更页码或页大小触发查询；页大小变更时回到第一页
  - 在 `handleSearch/handleReset` 中统一重置页码为 1

## 输入（Input）

- 页面业务字段与查询条件定义
- 列表接口与分页参数
- 表格列配置与是否包含图片预览列

## 输出（Output）

你需要生成或改造页面使其满足以下结构：
1. 查询区（search-area）
   - 使用 grid 实现“一行多列（可配置）”筛选项
   - 右侧显示“查询/重置/更多筛选”或“收起更多筛选”按钮
   - 展开态时“查询/重置”移至左侧 grid 下方
2. 操作区（action-area）
   - 左侧：数据总量与已勾选数量
   - 右侧：业务操作按钮
3. 表格区（table-area）
   - 含选择列、索引列与业务列
   - 如包含图片预览：提供“详情”链接并调用 `previewImage(fileId)`

## 强制规则（Constraints）

1. 查询区一行固定展示 3 个筛选项（300px），统一右侧按钮区
2. “查询/重置”在收起态显示在右侧，展开态显示在左侧 grid 下方
3. 操作区左侧显示数据总量与勾选数量，右侧放操作按钮
4. 图片预览列遵循模板实现，使用 `this.$viewerApi` 预览
5. 参数传递与请求按项目现有封装与约定执行

## 引用资源

- 页面规范说明： [resources/page-guidelines.md](resources/page-guidelines.md)
- 使用示例： [examples/usage.md](examples/usage.md)
- 代码模板： [templates/table-list.vue](templates/table-list.vue)
