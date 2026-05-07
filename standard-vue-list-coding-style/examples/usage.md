# 树表联动列表使用示例

展示如何配置和使用标准的左右树表联动列表组件。

## 页面级调用示例

```vue
<template>
  <div class="page-container">
    <StandardList
      :tree-data="departmentTree"
      :table-data="userList"
      :loading="loading"
      @node-click="handleNodeClick"
      @search="handleSearch"
      @page-change="handlePageChange"
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import StandardList from './components/StandardList.vue'

const loading = ref(false)
const departmentTree = ref([])
const userList = ref([])

// 模拟获取树数据
const fetchTreeData = async () => {
  departmentTree.value = [
    { id: 1, label: '总公司', children: [{ id: 2, label: '研发部' }] }
  ]
}

// 模拟获取表格数据
const fetchTableData = async (params = {}) => {
  loading.value = true
  try {
    // 模拟 API 请求
    await new Promise(resolve => setTimeout(resolve, 500))
    userList.value = [
      { id: 1, name: '张三', dept: '研发部', role: '前端开发' }
    ]
  } finally {
    loading.value = false
  }
}

const handleNodeClick = (node) => {
  fetchTableData({ deptId: node.id })
}

const handleSearch = (queryParams) => {
  fetchTableData(queryParams)
}

const handlePageChange = (pageInfo) => {
  fetchTableData(pageInfo)
}

onMounted(() => {
  fetchTreeData()
  fetchTableData()
})
</script>
```