<template>
  <div class="step1">
    <h3>步骤1：基本信息</h3>
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="输入项1" prop="field1">
        <el-input v-model="form.field1" placeholder="请输入"></el-input>
      </el-form-item>
      <el-form-item label="输入项2" prop="field2">
        <el-input v-model="form.field2" placeholder="请输入"></el-input>
      </el-form-item>
      <el-form-item label="选择项" prop="field3">
        <el-select v-model="form.field3" placeholder="请选择">
          <el-option label="选项1" value="option1"></el-option>
          <el-option label="选项2" value="option2"></el-option>
          <el-option label="选项3" value="option3"></el-option>
        </el-select>
      </el-form-item>
    </el-form>
    
    <div class="form-buttons">
      <el-button type="primary" @click="handleNext">下一步</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Step1',
  props: {
    formData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      form: {
        field1: '',
        field2: '',
        field3: ''
      },
      rules: {
        field1: [{ required: true, message: '请输入', trigger: 'blur' }],
        field2: [{ required: true, message: '请输入', trigger: 'blur' }],
        field3: [{ required: true, message: '请选择', trigger: 'change' }]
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
.step1 {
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
  }
}
</style>
