<template>
  <div class="standard-table-page">
    <div class="search-card">
      <div class="search-row">
        <div class="search-left">
          <el-form :inline="true" :model="query" class="search-form">
            <div class="search-grid" :class="{ 'is-collapsed': !searchExpanded }" :style="gridStyle">
              <el-form-item label="关键字">
                <el-input v-model="query.keywordLike" placeholder="输入关键字" clearable />
              </el-form-item>
              <el-form-item label="状态">
                <el-select v-model="query.statusIn" multiple clearable @change="handleImmediateSearch">
                  <el-option v-for="opt in statusOptions" :key="opt.value" :label="opt.label" :value="opt.value" />
                </el-select>
              </el-form-item>
              <el-form-item label="日期范围">
                <el-date-picker
                  v-model="query.dateRange"
                  type="daterange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  value-format="yyyy-MM-dd"
                  @change="handleImmediateSearch"
                />
              </el-form-item>
            </div>
            <div v-if="searchExpanded" class="search-actions-left">
              <el-button type="primary" @click="handleSearch">查询</el-button>
              <el-button @click="handleReset">重置</el-button>
            </div>
          </el-form>
        </div>
        <div class="search-right">
          <template v-if="!searchExpanded">
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
            <el-button type="text" @click="toggleExpand">更多筛选</el-button>
          </template>
          <template v-else>
            <el-button type="text" @click="toggleExpand">收起更多筛选</el-button>
          </template>
        </div>
      </div>
    </div>
    <div class="action-bar">
      <div class="action-bar__left">
        <span>已勾选 {{ selection.length }} / 总量 {{ total }}</span>
      </div>
      <div class="action-bar__right">
        <el-button type="primary" @click="handleExport">导出</el-button>
        <el-button @click="fetchList">刷新</el-button>
      </div>
    </div>
    <el-table
      ref="tableRef"
      v-loading="loading"
      :data="tableData"
      border
      @selection-change="handleSelectionChange"
    >
      <el-table-column type="selection" width="55" align="center" />
      <el-table-column type="index" label="序号" width="60" align="center" />
      <el-table-column
        v-for="(c, cI) in visibleColumns"
        :key="c.prop + cI"
        :label="c.label"
        :prop="c.prop"
        :min-width="c.minWidth || 140"
        :fixed="c.fixed"
        :align="c.align || 'left'"
      >
        <template slot-scope="scope">
          <span v-if="c.type === 'link'" class="table-cell-link" @click="handleView(scope.row)">
            {{ scope.row[c.prop] || '-' }}
          </span>
          <span v-else-if="c.type === 'result'">
            {{ scope.row.operationResult === 'WAIT' ? '-' : (scope.row[c.prop] || '-') }}
          </span>
          <span v-else>
            {{ scope.row[c.prop] || '-' }}
          </span>
        </template>
      </el-table-column>
      <el-table-column label="图片预览" width="120" align="center">
        <template slot-scope="scope">
          <div v-if="scope.row.businessFileDTOS && scope.row.businessFileDTOS.length">
            <a href="javascript:;" @click="previewImage(scope.row.businessFileDTOS[0].fileId)">查看图片</a>
          </div>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right" width="180" align="center">
        <template slot-scope="scope">
          <el-button type="text" size="mini" @click="handleRowView(scope.row)">查看</el-button>
          <el-button type="text" size="mini" @click="handleRowEdit(scope.row)">编辑</el-button>
          <el-dropdown v-if="moreRowActions && moreRowActions.length" trigger="click">
            <span class="el-dropdown-link">
              更多<i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item
                v-for="(act, idx) in moreRowActions"
                :key="idx"
                @click.native="handleRowMoreAction(act, scope.row)"
              >
                {{ act.label }}
              </el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
      </el-table-column>
    </el-table>
    <div class="table-pagination">
      <el-pagination
        background
        :current-page="pagination.page"
        :page-sizes="[10,20,50]"
        :page-size="pagination.pageSize"
        layout="total,prev,pager,next,sizes,jumper"
        :total="total"
        @size-change="onSizeChange"
        @current-change="onPageChange"
      />
    </div>
  </div>
</template>

<script>
export default {
  name: 'StandardTablePage',
  data() {
    return {
      loading: false,
      tableData: [],
      total: 0,
      selection: [],
      searchExpanded: false,
      query: {
        keywordLike: '',
        statusIn: [],
        dateRange: []
      },
      statusOptions: [
        { label: '启用', value: 'ENABLED' },
        { label: '停用', value: 'DISABLED' }
      ],
      moreRowActions: [],
      columns: [
        { label: '名称', prop: 'name', minWidth: 140 },
        { label: '状态', prop: 'status', minWidth: 120 },
        { label: '结果', prop: 'resultText', type: 'result', minWidth: 120 },
        { label: '详情', prop: 'detail', type: 'link', minWidth: 120, fixed: 'right' }
      ],
      displayColumns: ['name', 'status', 'resultText', 'detail'],
      pagination: { page: 1, pageSize: 10 }
    }
  },
  computed: {
    gridStyle() {
      return { gridTemplateColumns: 'repeat(3, 300px)' }
    },
    visibleColumns() {
      if (!Array.isArray(this.displayColumns) || this.displayColumns.length === 0) return this.columns
      return this.columns.filter(c => this.displayColumns.includes(c.prop))
    }
  },
  methods: {
    toggleExpand() {
      this.searchExpanded = !this.searchExpanded
    },
    handleImmediateSearch() {
      this.handleSearch()
    },
    defaultQuery() {
      return {
        keywordLike: '',
        statusIn: [],
        dateRange: []
      }
    },
    buildQueryParams() {
      const params = {}
      if (this.query.keywordLike && String(this.query.keywordLike).trim() !== '') params.keywordLike = this.query.keywordLike
      if (Array.isArray(this.query.statusIn) && this.query.statusIn.length) params.statusIn = this.query.statusIn.join(',')
      if (Array.isArray(this.query.dateRange) && this.query.dateRange.length === 2) {
        params.startDate = this.query.dateRange[0]
        params.endDate = this.query.dateRange[1]
      }
      params.page = this.pagination.page
      params.limit = this.pagination.pageSize
      return params
    },
    handleSelectionChange(val) {
      this.selection = val
    },
    handleView() {},
    handleRowView() {},
    handleRowEdit() {},
    handleRowMoreAction() {},
    onPageChange(page) {
      this.pagination.page = page
      this.fetchList()
    },
    onSizeChange(size) {
      this.pagination.pageSize = size
      this.pagination.page = 1
      this.fetchList()
    },
    async fetchList() {
      this.loading = true
      try {
        const params = this.buildQueryParams()
        this.tableData = []
        this.total = 0
      } finally {
        this.loading = false
      }
    },
    handleSearch() {
      this.pagination.page = 1
      this.fetchList()
    },
    handleReset() {
      this.query = this.defaultQuery()
      this.pagination.page = 1
      this.fetchList()
    },
    handleExport() {},
    previewImage(fileId) {
      if (!fileId) return
      const base = window['__CONFIG__'] && window['__CONFIG__'].requestBaseUrl ? window['__CONFIG__'].requestBaseUrl : ''
      const url = base + '/file/uploadFile.do?action=previewAsImage&fileId=' + fileId
      this.$viewerApi({ images: [url] })
    }
  }
}
</script>

<style scoped>
.standard-table-page {
  width: 100%;
}
.search-card {
  background: #fff;
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 12px;
}
.search-row {
  display: flex;
  justify-content: space-between;
}
.search-left {
  flex: 1;
}
.search-right {
  margin-left: 12px;
  display: flex;
  align-items: flex-start;
}
.search-grid {
  display: grid;
  grid-gap: 12px;
}
.search-grid.is-collapsed {
  max-height: 36px;
  overflow: hidden;
}
.search-actions-left {
  margin-top: 12px;
}
.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.table-cell-link {
  color: var(--theme-color, #2783f4);
  cursor: pointer;
}
.table-pagination {
  display: flex;
  justify-content: flex-end;
  padding: 12px 0;
}
</style>
