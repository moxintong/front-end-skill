<template>
  <div class="export-module-container">
    <!-- 导出按钮 -->
    <export-button 
      v-bind="exportConfig" 
      @success="handleExportSuccess" 
    />
    
    <!-- 导出任务列表（仅在需要查看异步任务进度时显示） -->
    <export-button-list 
      v-if="showTaskList" 
      :src="taskListSrc" 
    />
  </div>
</template>

<script>
// 引入导出模块组件
import ExportButton from '@/submodules/export-v1.0/export-button.vue'
import ExportButtonList from '@/submodules/export-v1.0/export-button-list.vue'

export default {
  components: {
    ExportButton,
    ExportButtonList
  },
  props: {
    // 导出类型编码 (必需)
    exportCode: {
      type: String,
      required: true
    },
    // 任务列表地址 (可选)
    taskListSrc: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      // 导出配置对象
      exportConfig: {
        code: this.exportCode, // 导出编码
        buttonName: '导出', // 按钮文本
        isCanExport: true, // 是否允许导出
        notAllowedExportText: '当前条件不允许导出', // 不允许时的提示
        extraParams: {} // 额外的查询参数
      },
      showTaskList: !!this.taskListSrc
    }
  },
  methods: {
    // 处理导出成功后的逻辑（如果有需要）
    handleExportSuccess() {
      this.$message.success('导出任务已提交')
    },
    // 更新导出配置（例如当查询条件变化时）
    updateExportConfig(newParams) {
      this.exportConfig.extraParams = { ...newParams }
    }
  }
}
</script>

<style scoped>
.export-module-container {
  display: flex;
  gap: 10px;
  align-items: center;
}
</style>
