<template>
  <div class="step2">
    <h3>步骤2：详细信息</h3>
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="文本域" prop="textarea">
        <el-input type="textarea" v-model="form.textarea" placeholder="请输入" rows="4"></el-input>
      </el-form-item>
      <el-form-item label="日期选择" prop="date">
        <el-date-picker v-model="form.date" type="date" placeholder="选择日期"></el-date-picker>
      </el-form-item>
      <el-form-item label="开关" prop="switch">
        <el-switch v-model="form.switch"></el-switch>
      </el-form-item>
    </el-form>
    
    <div class="form-buttons">
      <el-button @click="handlePrev">上一步</el-button>
      <el-button type="primary" @click="handleNext">下一步</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Step2',
  props: {
    formData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      form: {
        textarea: '',
        date: '',
        switch: false
      },
      rules: {
        textarea: [{ required: true, message: '请输入', trigger: 'blur' }],
        date: [{ required: true, message: '请选择日期', trigger: 'change' }]
      }
    }
  },
  mounted() {
    // 加载已保存的数据
    if (this.formData) {
      this.form = { ...this.formData }
    }
  },
  methods: {
    handlePrev() {
      this.$emit('prev-step')
    },
    handleNext() {
      this.$refs.form.validate((valid) => {
        if (valid) {
          this.$emit('update:formData', this.form)
          this.$emit('next-step')
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.step2 {
  h3 {
    font-size: 18px;
    color: #333;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #e1e4e8;
  }
  
  .form-buttons {
    margin-top: 30px;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }
}
</style>
