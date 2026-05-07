<template>
  <div class="preview-module-container">
    <!-- 文件预览链接/按钮 -->
    <a 
      href="javascript:;" 
      @click="previewFile" 
      class="preview-link"
    >
      {{ fileName }}
    </a>
  </div>
</template>

<script>
export default {
  props: {
    // 文件ID
    fileId: {
      type: String,
      required: true
    },
    // 文件名（含后缀，用于判断类型）
    fileName: {
      type: String,
      required: true
    },
    // 可选：自定义下载地址
    src: {
      type: String,
      default: ''
    }
  },
  methods: {
    previewFile() {
      // 构建预览路由参数
      const query = {
        file_id: this.fileId,
        name: this.fileName
      }
      
      if (this.src) {
        query.src = this.src
      }

      // 跳转到预览页面
      // 假设项目已配置了 /preview-file 路由指向 @/submodules/preview-file/views/index.vue
      this.$router.push({
        path: '/preview-file',
        query
      })
    }
  }
}
</script>

<style scoped>
.preview-link {
  color: #409EFF;
  text-decoration: none;
  cursor: pointer;
}
.preview-link:hover {
  text-decoration: underline;
}
</style>
