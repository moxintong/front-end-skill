<template>
  <div class="crud-module">
    <!-- 搜索区域 -->
    <el-card class="search-card">
      <template slot="header">
        <div class="search-header">
          <span>搜索条件</span>
          <el-button type="text" @click="toggleAdvanced">
            {{ showAdvanced ? '收起' : '展开' }} 高级筛选
          </el-button>
        </div>
      </template>
      <el-form
        :model="searchForm"
        label-width="100px"
        @submit.native.prevent
      >
        <el-row :gutter="20">
          <!-- 基本搜索字段 -->
          <el-col :span="8">
            <!-- 搜索字段1 -->
          </el-col>
          <el-col :span="8">
            <!-- 搜索字段2 -->
          </el-col>
          <el-col :span="8">
            <!-- 搜索字段3 -->
          </el-col>
        </el-row>
        <el-row v-if="showAdvanced" :gutter="20" style="margin-top: 15px;">
          <!-- 高级搜索字段 -->
          <el-col :span="8">
            <!-- 高级搜索字段1 -->
          </el-col>
          <el-col :span="8">
            <!-- 高级搜索字段2 -->
          </el-col>
          <el-col :span="8">
            <!-- 高级搜索字段3 -->
          </el-col>
        </el-row>
        <div class="search-buttons">
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </div>
      </el-form>
    </el-card>

    <!-- 工具栏 -->
    <div class="toolbar">
      <div class="toolbar-buttons">
        <el-button type="primary" @click="handleAdd">
          <i class="el-icon-plus"></i> 新增
        </el-button>
        <el-button @click="handleExport">
          <i class="el-icon-download"></i> 导出
        </el-button>
      </div>
    </div>

    <!-- 表格区域 -->
    <el-card class="table-card">
      <el-table
        v-loading="loading"
        :data="tableData"
        style="width: 100%"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"></el-table-column>
        <!-- 表格列 -->
        <el-table-column label="操作" width="180" fixed="right">
          <template slot-scope="scope">
            <el-button
              type="primary"
              size="small"
              @click="handleView(scope.row)"
            >
              查看
            </el-button>
            <el-button
              type="warning"
              size="small"
              @click="handleEdit(scope.row)"
            >
              编辑
            </el-button>
            <el-button
              type="danger"
              size="small"
              @click="handleDelete(scope.row)"
            >
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page="pagination.currentPage"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="pagination.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="pagination.total"
        ></el-pagination>
      </div>
    </el-card>

    <!-- 新增/编辑模态框 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <add-edit :item="currentItem" @save="handleSave" />
    </el-dialog>

    <!-- 详情模态框 -->
    <el-dialog
      title="详情"
      :visible.sync="detailVisible"
      width="800px"
      :close-on-click-modal="false"
    >
      <detail :item="currentItem" />
    </el-dialog>

    <!-- 删除确认对话框 -->
    <el-dialog
      title="确认删除"
      :visible.sync="deleteDialogVisible"
      width="300px"
      :close-on-click-modal="false"
    >
      <p>确定要删除此记录吗？</p>
      <div slot="footer" class="dialog-footer">
        <el-button @click="deleteDialogVisible = false">取消</el-button>
        <el-button type="danger" @click="confirmDelete">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import AddEdit from './add-edit.vue'
import Detail from './detail.vue'
import { getItems, deleteItem, exportItems } from './api'

export default {
  name: 'CrudIndex',
  components: {
    AddEdit,
    Detail
  },
  data() {
    return {
      // 搜索表单
      searchForm: {},
      showAdvanced: false,
      // 表格数据
      tableData: [],
      loading: false,
      // 选中项
      selectedRows: [],
      // 分页
      pagination: {
        currentPage: 1,
        pageSize: 10,
        total: 0
      },
      // 模态框状态
      dialogVisible: false,
      detailVisible: false,
      deleteDialogVisible: false,
      // 当前操作的记录
      dialogTitle: '',
      currentItem: {},
      currentItemId: null
    }
  },
  created() {
    this.loadData()
  },
  methods: {
    // 获取数据列表
    loadData() {
      this.loading = true
      const params = {
        page: this.pagination.currentPage,
        size: this.pagination.pageSize,
        ...this.searchForm
      }
      getItems(params).then(res => {
        this.tableData = res.data.records || []
        this.pagination.total = res.data.total || 0
      }).finally(() => {
        this.loading = false
      })
    },
    // 搜索
    handleSearch() {
      this.pagination.currentPage = 1
      this.loadData()
    },
    // 重置搜索
    handleReset() {
      this.searchForm = {}
      this.pagination.currentPage = 1
      this.loadData()
    },
    // 切换高级筛选
    toggleAdvanced() {
      this.showAdvanced = !this.showAdvanced
    },
    // 选择变化
    handleSelectionChange(selection) {
      this.selectedRows = selection
    },
    // 新增
    handleAdd() {
      this.dialogTitle = '新增记录'
      this.currentItem = {}
      this.currentItemId = null
      this.dialogVisible = true
    },
    // 编辑
    handleEdit(row) {
      this.dialogTitle = '编辑记录'
      this.currentItem = { ...row }
      this.currentItemId = row.id
      this.dialogVisible = true
    },
    // 查看详情
    handleView(row) {
      this.currentItem = { ...row }
      this.detailVisible = true
    },
    // 删除
    handleDelete(row) {
      this.currentItemId = row.id
      this.deleteDialogVisible = true
    },
    // 确认删除
    confirmDelete() {
      deleteItem(this.currentItemId).then(() => {
        this.$message.success('删除成功')
        this.deleteDialogVisible = false
        this.loadData()
      }).catch(() => {
        this.$message.error('删除失败')
      })
    },
    // 导出
    handleExport() {
      exportItems(this.searchForm).then(res => {
        const blob = new Blob([res], { type: 'application/vnd.ms-excel' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `数据列表_${new Date().getTime()}.xlsx`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        this.$message.success('导出成功')
      }).catch(() => {
        this.$message.error('导出失败')
      })
    },
    // 分页大小变化
    handleSizeChange(size) {
      this.pagination.pageSize = size
      this.loadData()
    },
    // 当前页码变化
    handleCurrentChange(current) {
      this.pagination.currentPage = current
      this.loadData()
    },
    // 提交表单
    handleSave(item) {
      this.dialogVisible = false
      this.loadData()
    }
  }
}
</script>

<style lang="scss" scoped>
// 变量定义
$spacing: 20px;
$margin-bottom: 20px;
$button-gap: 10px;
$search-buttons-margin-top: 15px;
$pagination-margin-top: 20px;

.crud-module {
  padding: $spacing;
  
  .search-card {
    margin-bottom: $margin-bottom;
    background-color: #fff;
    
    .search-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .search-buttons {
      margin-top: $search-buttons-margin-top;
      text-align: right;
    }
  }
  
  .toolbar {
    margin-bottom: $margin-bottom;
    display: flex;
    justify-content: flex-end;
    width: 100%;
    
    .toolbar-buttons {
      display: flex;
      gap: $button-gap;
    }
  }
  
  .table-card {
    margin-bottom: $margin-bottom;
    
    .pagination-container {
      margin-top: $pagination-margin-top;
      text-align: right;
    }
  }
  
  .dialog-footer {
    text-align: right;
  }
}
</style>
