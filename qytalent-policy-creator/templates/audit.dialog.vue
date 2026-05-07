<template>
  <el-dialog :visible.sync="visible" title="审核" width="520px">
    <el-form :model="form">
      <el-form-item label="审核结果">
        <el-select v-model="form.result" placeholder="请选择">
          <el-option label="通过" value="PASS" />
          <el-option label="不通过" value="REJECT" />
        </el-select>
      </el-form-item>

      <el-form-item label="审核意见">
        <el-input v-model="form.remark" type="textarea" :rows="4" placeholder="请输入" />
      </el-form-item>
    </el-form>

    <template slot="footer">
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script>
export default {
  name: 'AuditDialog',
  props: {
    visible: {
      type: Boolean,
      default: false,
    },
    detail: {
      type: Object,
      default: () => ({}),
    },
  },
  data() {
    return {
      submitting: false,
      form: {
        result: '',
        remark: '',
      },
    }
  },
  methods: {
    onCancel() {
      this.$emit('update:visible', false)
    },
    async onSubmit() {
      this.submitting = true
      try {
        const res = await this.$API.dynamicPost('/<api>.do?action=audit', {
          id: this.detail?.id,
          ...this.form,
        })
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || '审核失败')
        }
        this.$message?.success?.('审核成功')
        this.$emit('success')
      } catch (error) {
        console.error(error)
        this.$message?.error?.(error?.message || '审核失败')
      } finally {
        this.submitting = false
      }
    },
  },
}
</script>
