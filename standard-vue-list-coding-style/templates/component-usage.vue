<template>
  <div class="standard-list-layout">
    <!-- 左侧树 -->
    <div class="left-tree">
      <div class="tree-header">分类组织</div>
      <el-input
        v-model="filterText"
        placeholder="输入关键字进行过滤"
        class="filter-input"
        clearable
      />
      <el-tree
        ref="treeRef"
        :data="treeData"
        :props="defaultProps"
        default-expand-all
        :filter-node-method="filterNode"
        @node-click="handleNodeClick"
      />
    </div>

    <!-- 右侧内容区 -->
    <div class="right-content">
      <!-- 搜索区域 -->
      <div class="search-area">
        <el-form :inline="true" :model="queryParams">
          <el-form-item label="关键字">
            <el-input v-model="queryParams.keyword" placeholder="请输入" clearable />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 表格区域 -->
      <div class="table-area">
        <div class="table-toolbar">
          <el-button type="primary">新增</el-button>
          <el-button type="danger" :disabled="!selectedRows.length">批量删除</el-button>
        </div>
        
        <el-table 
          v-loading="loading" 
          :data="tableData" 
          border 
          @selection-change="handleSelectionChange"
          height="calc(100vh - 300px)"
        >
          <el-table-column type="selection" width="55" align="center" />
          <el-table-column prop="name" label="名称" />
          <el-table-column prop="status" label="状态" />
          <el-table-column label="操作" width="200" align="center">
            <template #default="{ row }">
              <el-button type="primary" link>编辑</el-button>
              <el-button type="danger" link>删除</el-button>
            </template>
          </el-table-column>
        </el-table>

        <!-- 分页 -->
        <div class="pagination-area">
          <el-pagination
            v-model:current-page="pageInfo.pageNum"
            v-model:page-size="pageInfo.pageSize"
            :total="total"
            :page-sizes="[10, 20, 50, 100]"
            layout="total, sizes, prev, pager, next, jumper"
            @size-change="handleSizeChange"
            @current-change="handleCurrentChange"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'

const props = defineProps({
  treeData: { type: Array, default: () => [] },
  tableData: { type: Array, default: () => [] },
  total: { type: Number, default: 0 },
  loading: { type: Boolean, default: false }
})

const emit = defineEmits(['search', 'node-click', 'page-change'])

// --- 树相关 ---
const treeRef = ref(null)
const filterText = ref('')
const defaultProps = { children: 'children', label: 'label' }

watch(filterText, (val) => {
  treeRef.value?.filter(val)
})

const filterNode = (value, data) => {
  if (!value) return true
  return data.label.includes(value)
}

const handleNodeClick = (data) => {
  emit('node-click', data)
}

// --- 表格查询与分页相关 ---
const queryParams = reactive({ keyword: '' })
const pageInfo = reactive({ pageNum: 1, pageSize: 10 })
const selectedRows = ref([])

const handleSearch = () => {
  pageInfo.pageNum = 1
  emit('search', { ...queryParams, ...pageInfo })
}

const handleReset = () => {
  queryParams.keyword = ''
  handleSearch()
}

const handleSelectionChange = (rows) => {
  selectedRows.value = rows
}

const handleSizeChange = (val) => {
  pageInfo.pageSize = val
  emit('page-change', { ...queryParams, ...pageInfo })
}

const handleCurrentChange = (val) => {
  pageInfo.pageNum = val
  emit('page-change', { ...queryParams, ...pageInfo })
}
</script>

<style scoped lang="scss">
.standard-list-layout {
  display: flex;
  height: 100%;
  gap: 16px;
  
  .left-tree {
    width: 250px;
    background: #fff;
    padding: 16px;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    
    .tree-header {
      font-weight: bold;
      margin-bottom: 12px;
    }
    .filter-input {
      margin-bottom: 12px;
    }
  }
  
  .right-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow: hidden;
    
    .search-area, .table-area {
      background: #fff;
      padding: 16px;
      border-radius: 4px;
    }
    
    .table-area {
      flex: 1;
      display: flex;
      flex-direction: column;
      
      .table-toolbar {
        margin-bottom: 16px;
      }
      .pagination-area {
        margin-top: 16px;
        display: flex;
        justify-content: flex-end;
      }
    }
  }
}
</style>