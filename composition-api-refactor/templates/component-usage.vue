<template>
  <div class="component-container">
    <!-- 组件模板内容 -->
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'

// Props & Emits
const props = defineProps({
  // 定义 props
})
const emit = defineEmits([/* 定义 emits */])

// 响应式状态
const count = ref(0)
const state = reactive({
  // 复杂状态
})

// 计算属性
const doubleCount = computed(() => count.value * 2)

// 方法
const handleAction = () => {
  // 处理逻辑
}

// 生命周期
onMounted(() => {
  // 挂载后逻辑
})
</script>

<style scoped>
.component-container {
  /* 组件样式 */
}
</style>