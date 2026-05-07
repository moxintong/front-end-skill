<template>
  <div class="policy-<policy>-apply-detail">
    <div class="header">
      <el-button type="primary" @click="onEdit">编辑</el-button>
    </div>

    <el-descriptions :column="2" border>
      <el-descriptions-item label="ID">{{ detail.id }}</el-descriptions-item>
      <el-descriptions-item label="示例字段">{{ detail.exampleField }}</el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script>
export default {
  data() {
    return {
      loading: false,
      detail: {},
    }
  },
  created() {
    this.fetchDetail()
  },
  methods: {
    async fetchDetail() {
      this.loading = true
      try {
        const res = await this.$API.dynamicGet('/<api>.do?action=detail', { id: this.$route.params.id })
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
    onEdit() {
      this.$router.push(`/policy/<policy>/${this.$route.params.id}/edit`)
    },
  },
}
</script>
