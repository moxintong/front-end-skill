<template>
  <div class="multi-step-form">
    <div class="form-header">
      <h2>{{ formTitle }}</h2>
    </div>
    
    <div class="step-container">
      <!-- 步骤条 -->
      <div class="step-bar">
        <el-steps :active="activeStep" finish-status="success">
          <el-step v-for="(step, index) in steps" :key="index" :title="step.title"></el-step>
        </el-steps>
      </div>
      
      <!-- 表单内容 -->
      <div class="form-content">
        <component 
          :is="currentComponent" 
          :form-data="formData" 
          @update:formData="updateFormData"
          @next-step="nextStep"
          @prev-step="prevStep"
          @submit-form="submitForm"
        />
      </div>
    </div>
  </div>
</template>

<script>
// 导入步骤组件
import Step1 from './views/step1.vue'
import Step2 from './views/step2.vue'
import Step3 from './views/step3.vue'

export default {
  name: 'MultiStepForm',
  components: {
    Step1,
    Step2,
    Step3
  },
  data() {
    return {
      formTitle: '分步表单',
      activeStep: 0,
      steps: [
        { title: '步骤1', component: 'Step1' },
        { title: '步骤2', component: 'Step2' },
        { title: '步骤3', component: 'Step3' }
      ],
      formData: {
        step1: {},
        step2: {},
        step3: {}
      }
    }
  },
  computed: {
    currentComponent() {
      return this.steps[this.activeStep].component
    }
  },
  methods: {
    updateFormData(data) {
      const stepKey = `step${this.activeStep + 1}`
      this.formData[stepKey] = { ...data }
    },
    nextStep() {
      if (this.activeStep < this.steps.length - 1) {
        this.activeStep++
      }
    },
    prevStep() {
      if (this.activeStep > 0) {
        this.activeStep--
      }
    },
    submitForm() {
      // 收集所有步骤的数据
      const allData = {
        ...this.formData.step1,
        ...this.formData.step2,
        ...this.formData.step3
      }
      
      console.log('提交的数据:', allData)
      // 这里可以调用API提交数据
      this.$message.success('表单提交成功！')
    }
  }
}
</script>

<style lang="scss" scoped>
.multi-step-form {
  padding: 20px;
  background-color: #f5f7fa;
  
  .form-header {
    text-align: center;
    margin-bottom: 30px;
    
    h2 {
      font-size: 24px;
      color: #333;
      font-weight: 600;
    }
  }
  
  .step-container {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 30px;
    
    .step-bar {
      margin-bottom: 30px;
    }
    
    .form-content {
      min-height: 400px;
    }
  }
}
</style>
