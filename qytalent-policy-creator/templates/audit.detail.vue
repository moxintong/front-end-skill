<template>
  <div class="policy-<policy>-audit-detail">
    <div class="header">
      <el-button type="primary" @click="openAuditDialog">审核</el-button>
    </div>

    <el-descriptions :column="2" border>
      <el-descriptions-item label="ID">{{ detail.id }}</el-descriptions-item>
      <el-descriptions-item label="示例字段">{{ detail.exampleField }}</el-descriptions-item>
    </el-descriptions>

    <AuditDialog :visible.sync="auditDialogVisible" :detail="detail" @success="onAuditSuccess" />
  </div>
</template>

<script>
import AuditDialog from '../AuditDialog.vue'

export default {
  components: { AuditDialog },
  data() {
    return {
      loading: false,
      detail: {},
      auditDialogVisible: false,
    }
  },
  created() {
    this.fetchDetail()
  },
  methods: {
    async fetchDetail() {
      this.loading = true
      try {
        const res = await this.$API.dynamicGet('/<api>.do?action=auditDetail', { id: this.$route.params.id })
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || '获取失败')
        }
        this.detail = res.data || {}
      } catch (error) {
        console.error(error)
        this.detail = {}
        this.$message?.error?.(error?.message || '获取失败')
      } finally {
        this.loading = false
      }
    },
    openAuditDialog() {
      this.auditDialogVisible = true
    },
    onAuditSuccess() {
      this.auditDialogVisible = false
      this.fetchDetail()
    },
  },
}
</script>
