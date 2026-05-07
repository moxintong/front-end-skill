<template>
  <div class="policy-<policy>-apply-new">
    <el-form ref="form" :model="form">
      <el-form-item label="示例字段">
        <el-input v-model="form.exampleField" placeholder="请输入" />
      </el-form-item>

      <div class="actions">
        <el-button type="primary" :loading="submitting" @click="onSubmit">提交</el-button>
      </div>
    </el-form>
  </div>
</template>

<script>
import { init } from '../../../models/policy-<policy>/index.js'

export default {
  data() {
    return {
      submitting: false,
      form: init(),
    }
  },
  methods: {
    async onSubmit() {
      this.submitting = true
      try {
        const res = await this.$API.dynamicPost('/<api>.do?action=save', this.form)
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || '提交失败')
        }
        const id = res?.data?.id || res?.data
        if (id) {
          this.$router.replace(`/policy/<policy>/${id}`)
        } else {
          this.$router.replace(`/policy/<policy>/list`)
        }
      } catch (error) {
        console.error(error)
        this.$message?.error?.(error?.message || '提交失败')
      } finally {
        this.submitting = false
      }
    },
  },
}
</script>
