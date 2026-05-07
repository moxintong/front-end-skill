<template>
  <div class="step3">
    <h3>步骤3：确认提交</h3>
    <div class="confirm-info">
      <h4>步骤1：基本信息</h4>
      <el-descriptions :column="2">
        <el-descriptions-item label="输入项1">{{ formData.step1.field1 }}</el-descriptions-item>
        <el-descriptions-item label="输入项2">{{ formData.step1.field2 }}</el-descriptions-item>
        <el-descriptions-item label="选择项">{{ formData.step1.field3 }}</el-descriptions-item>
      </el-descriptions>
      
      <h4>步骤2：详细信息</h4>
      <el-descriptions :column="1">
        <el-descriptions-item label="文本域">{{ formData.step2.textarea }}</el-descriptions-item>
        <el-descriptions-item label="日期选择">{{ formData.step2.date }}</el-descriptions-item>
        <el-descriptions-item label="开关">{{ formData.step2.switch ? '开启' : '关闭' }}</el-descriptions-item>
      </el-descriptions>
    </div>
    
    <div class="form-buttons">
      <el-button @click="handlePrev">上一步</el-button>
      <el-button type="primary" @click="handleSubmit">提交</el-button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Step3',
  props: {
    formData: {
      type: Object,
      default: () => ({})
    }
  },
  methods: {
    handlePrev() {
      this.$emit('prev-step')
    },
    handleSubmit() {
      this.$emit('submit-form')
    }
  }
}
</script>

<style lang="scss" scoped>
.step3 {
  h3 {
    font-size: 18px;
    color: #333;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 1px solid #e1e4e8;
  }
  
  .confirm-info {
    margin-bottom: 30px;
    
    h4 {
      font-size: 16px;
      color: #333;
      margin: 20px 0 10px 0;
    }
    
    .el-descriptions {
      margin-bottom: 20px;
    }
  }
  
  .form-buttons {
    margin-top: 30px;
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }
}
</style>
