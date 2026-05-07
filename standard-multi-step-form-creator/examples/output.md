# 输出示例

## 生成的文件

```
multi-step-form/
├── index.vue          # 主页面（步骤管理）
└── views/
    ├── step1.vue      # 步骤1：基本信息
    ├── step2.vue      # 步骤2：详细信息
    └── step3.vue      # 步骤3：确认提交
```

## index.vue

```vue
<template>
  <div class="multi-step-form">
    <div class="form-header">
      <h2>分步表单示例</h2>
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
      activeStep: 0,
      steps: [
        { title: '基本信息', component: 'Step1' },
        { title: '详细信息', component: 'Step2' },
        { title: '确认提交', component: 'Step3' }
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
```

## views/step1.vue

```vue
<template>
  <div class="step1">
    <h3>基本信息</h3>
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="姓名" prop="name">
        <el-input v-model="form.name" placeholder="请输入姓名"></el-input>
      </el-form-item>
      <el-form-item label="年龄" prop="age">
        <el-input type="number" v-model="form.age" placeholder="请输入年龄"></el-input>
      </el-form-item>
      <el-form-item label="性别" prop="gender">
        <el-radio-group v-model="form.gender">
          <el-radio label="male">男</el-radio>
          <el-radio label="female">女</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    
    <div class="form-buttons">
      <el-button @click="handleNext">下一步</el-button>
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
        name: '',
        age: '',
        gender: ''
      },
      rules: {
        name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
        age: [
          { required: true, message: '请输入年龄', trigger: 'blur' },
          { type: 'number', message: '年龄必须是数字', trigger: 'blur' }
        ],
        gender: [{ required: true, message: '请选择性别', trigger: 'change' }]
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
```

## views/step2.vue

```vue
<template>
  <div class="step2">
    <h3>详细信息</h3>
    <el-form ref="form" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" placeholder="请输入邮箱"></el-input>
      </el-form-item>
      <el-form-item label="电话" prop="phone">
        <el-input v-model="form.phone" placeholder="请输入电话"></el-input>
      </el-form-item>
      <el-form-item label="地址" prop="address">
        <el-input type="textarea" v-model="form.address" placeholder="请输入地址"></el-input>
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
        email: '',
        phone: '',
        address: ''
      },
      rules: {
        email: [
          { required: true, message: '请输入邮箱', trigger: 'blur' },
          { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
        ],
        phone: [
          { required: true, message: '请输入电话', trigger: 'blur' },
          { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
        ],
        address: [{ required: true, message: '请输入地址', trigger: 'blur' }]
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
```

## views/step3.vue

```vue
<template>
  <div class="step3">
    <h3>确认提交</h3>
    <div class="confirm-info">
      <h4>基本信息</h4>
      <el-descriptions :column="2">
        <el-descriptions-item label="姓名">{{ formData.step1.name }}</el-descriptions-item>
        <el-descriptions-item label="年龄">{{ formData.step1.age }}</el-descriptions-item>
        <el-descriptions-item label="性别">{{ formData.step1.gender === 'male' ? '男' : '女' }}</el-descriptions-item>
      </el-descriptions>
      
      <h4>详细信息</h4>
      <el-descriptions :column="1">
        <el-descriptions-item label="邮箱">{{ formData.step2.email }}</el-descriptions-item>
        <el-descriptions-item label="电话">{{ formData.step2.phone }}</el-descriptions-item>
        <el-descriptions-item label="地址">{{ formData.step2.address }}</el-descriptions-item>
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
```
