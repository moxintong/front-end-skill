<template>
  <div class="import-module-container">
    <!-- 导入按钮 -->
    <import-button 
      v-bind="importConfig" 
      @importCallback="handleImportCallback" 
      @closeBaseDialog="handleCloseBaseDialog" 
    />
  </div>
</template>

<script>
// 引入导入模块组件
import ImportButton from '@/submodules/import/views/import-button.vue'

export default {
  components: {
    ImportButton
  },
  props: {
    // 导入配置编码 (必需)
    importCode: {
      type: String,
      required: true
    },
    // 其他请求参数
    extraInfo: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      // 导入配置对象
      importConfig: {
        code: this.importCode, // 导入编码
        buttonText: '批量导入', // 按钮文本
        buttonType: 'primary', // 按钮样式
        buttonTypeText: 'button', // 按钮形式：button 或 text
        otherReqInfo: this.extraInfo // 其他参数
      }
    }
  },
  methods: {
    // 导入成功后的回调（可能包含导入结果数据）
    handleImportCallback(data) {
      console.log('Import Callback:', data)
      this.$message.success('导入处理完成')
    },
    // 弹窗关闭回调，isRefresh 标识是否需要刷新列表
    handleCloseBaseDialog(isRefresh) {
      if (isRefresh) {
        this.$emit('refresh-list') // 通知父组件刷新列表
      }
    }
  }
}
</script>

<style scoped>
.import-module-container {
  display: inline-block;
  margin-left: 10px;
}
</style>
