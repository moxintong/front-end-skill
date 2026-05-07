<template>
  <el-dialog
    v-model="dialogVisible"
    :title="title"
    :width="width"
    :close-on-click-modal="false"
    :before-close="handleClose"
    class="standard-dialog"
  >
    <!-- 弹窗主体内容 -->
    <div class="dialog-body" v-loading="loading">
      <slot>
        <!-- 默认表单或其他内容 -->
        <p>这是标准弹窗内容区</p>
      </slot>
    </div>

    <!-- 弹窗底部操作按钮 -->
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="handleCancel">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">
          确 定
        </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true
  },
  title: {
    type: String,
    default: '标准弹窗标题'
  },
  width: {
    type: String,
    default: '600px'
  }
})

const emit = defineEmits(['update:visible', 'success', 'cancel'])

// 计算属性实现 v-model 双向绑定
const dialogVisible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val)
})

// 状态控制
const loading = ref(false)
const submitLoading = ref(false)

// 关闭处理
const handleClose = (done) => {
  if (submitLoading.value) return
  emit('cancel')
  done()
}

const handleCancel = () => {
  dialogVisible.value = false
  emit('cancel')
}

// 提交处理
const handleSubmit = async () => {
  submitLoading.value = true
  try {
    // 模拟异步提交
    await new Promise(resolve => setTimeout(resolve, 1000))
    emit('success')
    dialogVisible.value = false
  } catch (error) {
    console.error('Submit failed:', error)
  } finally {
    submitLoading.value = false
  }
}
</script>

<style scoped>
.standard-dialog .dialog-body {
  padding: 10px 0;
  max-height: 60vh;
  overflow-y: auto;
}
</style>