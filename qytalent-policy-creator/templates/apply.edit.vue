<template>
  <div class="policy-<policy>-apply-edit">
    <el-form ref="form" :model="form">
      <el-form-item label="示例字段">
        <el-input v-model="form.exampleField" placeholder="请输入" />
      </el-form-item>

      <div class="actions">
        <el-button type="primary" :loading="submitting" @click="onSubmit">保存</el-button>
      </div>
    </el-form>
  </div>
</template>

<script>
import { init } from '../../../models/policy-<policy>/index.js'

export default {
  data() {
    return {
      loading: false,
      submitting: false,
      form: init(),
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
        this.form = init(res.data || {})
      } catch (error) {
        console.error(error)
        this.$message?.error?.(error?.message || '获取失败')
      } finally {
        this.loading = false
      }
    },
    async onSubmit() {
      this.submitting = true
      try {
        const res = await this.$API.dynamicPost('/<api>.do?action=update', {
          ...this.form,
          id: this.$route.params.id,
        })
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || '保存失败')
        }
        this.$router.replace(`/policy/<policy>/${this.$route.params.id}`)
      } catch (error) {
        console.error(error)
        this.$message?.error?.(error?.message || '保存失败')
      } finally {
        this.submitting = false
      }
    },
  },
}
</script>
