# 列表页页面规范（search-area / action-area / table-area）

## 查询区（search-area）

- 一行三个筛选项：使用 grid 实现 `repeat(3, 300px)`
- 收起态：右侧显示“查询/重置/更多筛选”
- 展开态：右侧仅显示“收起更多筛选”，查询/重置在左侧 grid 下方
- 按钮均在右侧按钮区（收起态）

### 交互细则

- 展开/收起切换：收起态右侧“查询/重置/更多筛选”，展开态右侧仅“收起更多筛选”
- 即时搜索：日期/月份/年份、下拉选择等字段变更后可直接触发查询
- 列数与宽度：默认每行 3项（300px），可按页面需要调整

## 操作区（action-area）

- 左侧显示表格数据总量与已勾选数量
- 右侧放置业务操作按钮
- 支持“勾选所有页数据/取消勾选”与“导出/刷新/设置”等操作

## 表格区（table-area）

- 含选择列、索引列与业务列
- 统一列配置：`columns` + `displayColumns`（或 `visibleColumns`）模式
- 行内右侧固定“操作”列，超过 3-4 个动作收起至“更多”
- 分页器位于表格下方靠右，布局：`total, prev, pager, next, sizes, jumper`

### 列配置建议（示例）

```js
data() {
  return {
    columns: [
      { label: '名称', prop: 'name', minWidth: 140 },
      { label: '链接字段', prop: 'linkText', minWidth: 160, type: 'link' },
      { label: '结果字段', prop: 'result', minWidth: 140, type: 'result' }
    ],
    displayColumns: [] // 优先使用配置后的列；为空时回退至 columns
  }
},
computed: {
  visibleColumns() {
    return (this.displayColumns && this.displayColumns.length) ? this.displayColumns : this.columns
  }
}
```

### 动态列渲染（示例）

```vue
<el-table-column
  v-for="(c, cI) in visibleColumns"
  :key="c.prop + cI"
  :label="c.label"
  :prop="c.prop"
  :min-width="c.minWidth || 140"
  :fixed="c.fixed"
>
  <template slot-scope="scope">
    <span v-if="c.type === 'link'" class="table-cell-link" @click="handleView(scope.row)">
      {{ scope.row[c.prop] || '-' }}
    </span>
    <span v-else-if="c.type === 'result'">
      {{ scope.row.operationResult === 'WAIT' ? '-' : (scope.row[c.prop] || '-') }}
    </span>
    <span v-else class="table-cell-text">{{ scope.row[c.prop] || '-' }}</span>
  </template>
</el-table-column>
```

### 行操作列（示例）

```vue
<el-table-column label="操作" fixed="right" align="center" width="200">
  <template slot-scope="scope">
    <el-button v-for="(btn, idx) in primaryActions(scope.row)" :key="idx" type="text" @click="onAction(btn, scope.row)">
      {{ btn.name }}
    </el-button>
    <el-popover v-if="moreActions(scope.row).length" trigger="hover" popper-class="table-list-to-b-popover">
      <el-button v-for="(btn, idx) in moreActions(scope.row)" :key="idx" type="text" class="more-btn" @click="onAction(btn, scope.row)">
        {{ btn.name }}
      </el-button>
      <i slot="reference" class="el-icon-more more-handle" />
    </el-popover>
  </template>
</el-table-column>
```

### 分页器（示例）

```vue
<div class="flex justify-end pt-4">
  <el-pagination
    :current-page="pagination.page"
    :page-size="pagination.pageSize"
    :total="total"
    :page-sizes="[10, 20, 50]"
    layout="total, prev, pager, next, sizes, jumper"
    @size-change="onSizeChange"
    @current-change="onPageChange"
  />
</div>
```

- 图片预览列示例：

```vue
<el-table-column label="湿度曲线趋势分析图" width="100" align="center">
  <template slot-scope="scope">
    <div class="link-cell" v-if="scope.row.businessFileDTOS && scope.row.businessFileDTOS.length > 0">
      <a
        href="javascript:;"
        class="blue"
        style="-webkit-line-clamp: 1; max-height: 25px; cursor: pointer; font-size: 12px; text-decoration: none;"
        @click="previewImage(scope.row.businessFileDTOS[0].fileId)"
        v-throttle
      >
        <div>详情</div>
      </a>
    </div>
    <span v-else>--</span>
  </template>
</el-table-column>
```

图片预览方法：

```js
previewImage(fileId) {
  if (!fileId) {
    this.$message.error('文件不存在')
    return
  }
  const fileUrl = window['__CONFIG__'].requestBaseUrl + `/file/uploadFile.do?action=previewAsImage&fileId=${fileId}`
  this.$viewerApi({
    images: [fileUrl]
  })
}
```

