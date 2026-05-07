# 输出示例

产出使用 Composition API 的 Vue3 组件结构。

```vue
<template>
  <div class="standard-card">
    <h1 class="standard-card__title">{{ title }}</h1>
    <button class="standard-card__action" @click="handleClick">操作</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['action-click'])
const title = ref('')

const handleClick = () => {
  emit('action-click')
}
</script>

<style scoped>
.standard-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
```
