```vue
<template>
  <div class="form-page">
    <el-form ref="form" class="form-container" :model="form" :rules="rules" :validate-on-rule-change="false" label-width="120px">
      <el-divider content-position="left">{{ pageTitle }}</el-divider>
      <div class="form-row">
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" maxlength="50" placeholder="请输入姓名" show-word-limit />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" placeholder="请输入邮箱" />
        </el-form-item>
        <el-form-item label="生日" prop="birthday">
          <el-date-picker v-model="form.birthday" type="date" value-format="yyyy-MM-dd" format="yyyy-MM-dd" placeholder="请选择日期" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" placeholder="请选择角色">
            <el-option label="管理员" value="admin" />
            <el-option label="普通用户" value="user" />
          </el-select>
        </el-form-item>
      </div>
      <el-divider content-position="left">附件</el-divider>
      <el-form-item label="简历附件" prop="resumeFiles">
        <el-upload
          ref="resumeUpload"
          :action="uploadAction"
          :file-list="form.resumeFiles"
          list-type="text"
          :on-success="onUploadSuccess"
          :on-remove="onUploadRemove"
          :limit="5"
        >
          <el-button type="primary" size="small">点击上传</el-button>
        </el-upload>
      </el-form-item>
    </el-form>
    <div class="form-actions">
      <el-button type="primary" @click="onSave">提交</el-button>
      <el-button @click="onReset">重置</el按钮>
    </div>
  </div>
</template>
<script>
export default {
  name: 'UserProfileForm',
  props: {
    id: { type: [String, Number], default: '' }
  },
  data() {
    return {
      pageTitle: '用户信息',
      uploadAction: '/upload',
      innerId: '',
      isSubmitting: false,
      form: {
        name: '',
        email: '',
        birthday: '',
        role: '',
        resumeFiles: []
      },
      rules: {
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        email: [{ type: 'email', required: true, message: '请输入有效邮箱', trigger: 'blur' }],
        role: [{ required: true, message: '请选择角色', trigger: 'change' }]
      }
    }
  },
  watch: {
    'form.role'(val) {
      if (val === 'admin' && !this.rules.email.find(r => r.required)) {
        this.rules.email = [{ type: 'email', required: true, message: '请输入有效邮箱', trigger: 'blur' }]
      }
    }
  },
  mounted() {
    this.init()
  },
  methods: {
    init() {
      const routeId = this.$route && this.$route.query ? this.$route.query.id : ''
      this.innerId = this.id || routeId || ''
      if (this.innerId) this.fetchDetail()
    },
    fetchDetail() {
      REQUEST_DETAIL({ id: this.innerId }).then((res) => {
        const data = res && res.data ? res.data : res
        Object.keys(this.form).forEach((k) => {
          if (data[k] !== undefined) this.form[k] = data[k]
        })
      })
    },
    onUploadSuccess(file, fileList) {
      this.form.resumeFiles = fileList
    },
    onUploadRemove(file, fileList) {
      this.form.resumeFiles = fileList
    },
    onSave() {
      this.$refs.form.validate((valid) => {
        if (valid) this.save()
      })
    },
    onReset() {
      this.$refs.form.resetFields()
    },
    save() {
      if (this.isSubmitting) return
      this.isSubmitting = true
      const payload = { id: this.innerId, ...this.form, FILES_PAYLOAD: this.form.resumeFiles }
      REQUEST_SAVE(payload).then((res) => {
        const ok = !!res
        if (ok) {
          this.$message.success('保存成功')
        } else {
          this.$message.error('保存失败')
        }
        this.isSubmitting = false
      })
    }
  }
}
</script>
<style scoped>
.form-page { padding: 0; }
.form-container .el-form-item { width: 100%; margin-bottom: 20px; overflow: visible; }
.form-container .el-form-item .el-form-item__content > .el-input,
.form-container .el-form-item .el-form-item__content > .el-select,
.form-container .el-form-item .el-form-item__content > .el-textarea,
.form-container .el-form-item .el-form-item__content > .el-date-editor { width: 100%; }
.form-container .el-form-item .el-form-item__error { position: static; margin-top: 4px; line-height: 1.2; }
.form-actions { margin-top: 12px; display: flex; justify-content: flex-end; gap: 8px; }
</style>
``` 
