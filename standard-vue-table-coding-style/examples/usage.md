# 标准列表页使用示例

## 示例：创建标准化 table-list 页面

**输入（Input）：**
- 需要一个包含查询区多列（可配置）、右侧按钮、展开/收起交互的列表页
- 操作区左侧显示总数与已选数量，右侧放操作按钮
- 表格包含一个图片预览列

**输出（Output）：**

```vue
<template>
  <standard-table-list />
</template>

<script>
import StandardTableList from '../templates/table-list.vue'

export default {
  components: { StandardTableList }
}
</script>
```

## 自定义字段与接口

在 `templates/table-list.vue` 基础上：
- 调整 `query` 字段与对应表单项
- 在 `fetchList()` 中接入实际接口，填充 `tableData` 与 `total`
- 在表格列中根据业务调整列定义与 `prop`（`columns` / `displayColumns`）
- 若需要“更多操作”/动态按钮，可在“操作列”中注入业务按钮逻辑
- 分页器位于表格下方靠右，查询/重置需重置页码为 1

> 说明：模板中查询区固定三列（300px），无需额外配置。

### 配置显示列

```js
data() {
  return {
    displayColumns: ['name', 'status', 'resultText', 'detail']
  }
}
```

### 配置操作列更多动作

```js
data() {
  return {
    moreRowActions: [
      { label: '删除', value: 'delete' },
      { label: '复制', value: 'copy' }
    ]
  }
},
methods: {
  handleRowView(row) {
  },
  handleRowEdit(row) {
  },
  handleRowMoreAction(action, row) {
    if (action.value === 'delete') {
    }
    if (action.value === 'copy') {
    }
  }
}
```
