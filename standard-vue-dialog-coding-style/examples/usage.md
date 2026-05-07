# 弹窗组件使用示例

展示如何在父组件中调用标准弹窗组件。

## 父组件调用

```vue
<template>
  <div class="page-container">
    <el-button type="primary" @click="handleOpen">打开弹窗</el-button>
    
    <!-- 引入标准弹窗组件 -->
    <StandardDialog 
      v-model:visible="dialogVisible" 
      @success="handleSuccess"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import StandardDialog from './components/StandardDialog.vue'

const dialogVisible = ref(false)

const handleOpen = () => {
  dialogVisible.value = true
}

const handleSuccess = () => {
  console.log('操作成功，刷新列表等操作...')
}
</script>
```