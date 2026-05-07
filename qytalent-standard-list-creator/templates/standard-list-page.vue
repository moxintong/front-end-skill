<template>
  <div class="nsrc-tailwind flex flex-col p-4">
    <div class="flex flex-col space-y-4 p-4 bg-white rounded-xl">
      <div class="flex flex-row items-start">
        <div class="flex flex-col">
          <el-form
            :model="query"
            :inline="true"
            class="search-form grid gap-4"
            :style="[
              { gridTemplateColumns: 'repeat(3, 330px)' },
              !expanded ? { maxHeight: '36px', overflow: 'hidden' } : {},
            ]"
          >
            <el-form-item>
              <template #label>
                <span>字段 1</span>
              </template>
              <el-input v-model="query.field1Like" placeholder="请输入" clearable />
            </el-form-item>

            <el-form-item>
              <template #label>
                <span>字段 2</span>
              </template>
              <el-select v-model="query.field2In" placeholder="请选择" multiple collapse-tags filterable clearable>
                <el-option v-for="opt in field2Options" :key="opt.value" :label="opt.label" :value="opt.value" />
              </el-select>
            </el-form-item>
          </el-form>

          <div v-if="expanded" class="flex flex-row items-center space-x-4 mt-6 gap-2">
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </div>
        </div>

        <div class="flex flex-row items-center space-x-4 ml-8 gap-2">
          <template v-if="!expanded">
            <el-button type="primary" @click="handleSearch">查询</el-button>
            <el-button @click="handleReset">重置</el-button>
          </template>
          <el-button @click="toggleExpand">{{ expanded ? '收起更多筛选' : '更多筛选' }}</el-button>
        </div>
      </div>

      <div class="flex flex-row items-center justify-between">
        <div class="text-sm">
          已选 {{ selectedRows.length }} 条
        </div>
        <div class="flex flex-row items-center gap-2">
          <el-button :loading="exportLoading" @click="handleExport">导出</el-button>
        </div>
      </div>

      <el-table
        ref="tableRef"
        v-loading="loading"
        :data="tableData"
        border
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column label="字段 A" prop="fieldA" min-width="140" />
      </el-table>

      <div class="flex flex-row justify-end pt-4">
        <el-pagination v-bind="paginationProps" @current-change="onPageChange" @size-change="onSizeChange" />
      </div>
    </div>
  </div>
</template>

<script>
import paginationMixin from '@/views/policy/utils/pagination'

export default {
  mixins: [paginationMixin],
  data() {
    return {
      loading: false,
      exportLoading: false,
      expanded: false,
      query: {
        field1Like: '',
        field2In: [],
      },
      field2Options: [],
      tableData: [],
      selectedRows: [],
    }
  },
  computed: {
    queryParams() {
      const params = {
        ...this.query,
      }

      Object.keys(params).forEach((key) => {
        const val = params[key]
        const isEmptyArray = Array.isArray(val) && val.length === 0
        const isEmptyString = typeof val === 'string' && val.trim() === ''
        if (val === null || val === undefined || isEmptyArray || isEmptyString) {
          delete params[key]
        }
      })

      Object.keys(params).forEach((key) => {
        if (key.endsWith('In') && Array.isArray(params[key])) {
          params[key] = params[key].join(',')
        }
      })

      return params
    },
  },
  created() {
    this.fetchList()
  },
  methods: {
    toggleExpand() {
      this.expanded = !this.expanded
    },
    handleSearch() {
      this.resetPagination()
      this.fetchList()
    },
    handleReset() {
      this.query = {
        field1Like: '',
        field2In: [],
      }
      this.resetPagination()
      this.fetchList()
    },
    onPaginationChange() {
      this.fetchList()
    },
    handleSelectionChange(rows) {
      this.selectedRows = Array.isArray(rows) ? rows : []
    },
    async fetchList() {
      this.loading = true
      try {
        const res = await this.$API.dynamicGet('/<api>.do?action=list', {
          ...this.queryParams,
          ...this.pagination,
        })
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || '请求失败')
        }
        const data = res.data || {}
        this.tableData = Array.isArray(data?.content) ? data.content : []
        this.setTotal(data?.totalElements || 0)
      } catch (error) {
        console.error(error)
        this.tableData = []
        this.setTotal(0)
        this.$message?.error?.(error?.message || '获取失败')
      } finally {
        this.loading = false
      }
    },
    async handleExport() {
      this.exportLoading = true
      try {
        const params = {
          ...this.queryParams,
        }

        if (this.selectedRows.length > 0) {
          params.idIn = this.selectedRows.map(row => row.id).join(',')
        }

        const res = await this.$API.dynamicGet('/<api>.do?action=export', params)
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || '导出失败')
        }
      } catch (error) {
        console.error(error)
        this.$message?.error?.(error?.message || '导出失败')
      } finally {
        this.exportLoading = false
      }
    },
  },
}
</script>

