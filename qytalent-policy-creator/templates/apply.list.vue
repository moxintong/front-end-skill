<template>
  <div class="policy-<policy>-apply-list">
    <div class="table-wrapper">
      <el-table :data="(tableData && tableData.content) ? tableData.content : []" border>
        <el-table-column label="ID" prop="id" min-width="120" />
        <el-table-column label="更新时间" prop="updateTime" min-width="180" />
        <el-table-column label="操作" min-width="180">
          <template slot-scope="{ row }">
            <el-button type="text" @click="onView(row)">查看</el-button>
            <el-button type="text" @click="onEdit(row)">编辑</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>

    <div class="pagination-wrapper">
      <el-pagination v-bind="paginationProps" @current-change="onPageChange" @size-change="onSizeChange" />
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
      tableData: {},
      queryForm: {},
    }
  },
  created() {
    this.fetchList()
  },
  methods: {
    async fetchList() {
      this.loading = true
      try {
        const res = await this.$API.dynamicGet('/<api>.do?action=list', {
          ...this.queryForm,
          ...this.pagination,
        })
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || '请求失败')
        }
        this.tableData = res.data || {}
      } catch (error) {
        console.error(error)
        this.tableData = {}
        this.$message?.error?.(error?.message || '获取失败')
      } finally {
        this.loading = false
      }
    },
    onPaginationChange() {
      this.fetchList()
    },
    onView(row) {
      this.$router.push(`/policy/<policy>/${row.id}`)
    },
    onEdit(row) {
      this.$router.push(`/policy/<policy>/${row.id}/edit`)
    },
  },
}
</script>
