<template>
  <div class="file-upload-section">
    <!-- 
      v-bind="uploadOptions": 绑定配置对象
      @successCallback="onUploadSuccess": 监听上传成功事件
    -->
    <file-upload 
      ref="fileUploadRef"
      v-bind="uploadOptions" 
      @successCallback="onUploadSuccess" 
    />
  </div>
</template>

<script>
// 引入附件上传组件
import fileUpload from '@/submodules/file-upload/views/index.vue'

export default {
  components: {
    fileUpload
  },
  data() {
    return {
      // 上传组件配置
      uploadOptions: {
        // 按钮文本
        buttonText: '上传图片',
        // 允许的文件扩展名
        allowedExtensions: ['jpg', 'png', 'jpeg'],
        // 文件大小限制 (MB)
        maxFileSize: 5,
        // 上传数量限制
        limit: 1,
        // 是否开启多选
        multiple: false,
        // 是否开启裁剪 (仅 multiple: false 且为图片时有效)
        isAutoCrop: true,
        // 裁剪框宽度
        autoCropWidth: 200,
        // 裁剪框高度
        autoCropHeight: 200,
        // 裁剪比例 [宽, 高]
        fixedNumber: [1, 1],
        // 其他上传参数 (随文件一起提交)
        otherData: {
          folder: 'avatar'
        },
        // 已上传文件列表 (回显用)
        fileList: [],
        // 是否显示文件数量提示
        showLimitTooltip: true,
        // 是否显示文件大小提示
        showSizeTooltip: true,
        // 是否显示下载按钮
        showDownload: false
      }
    }
  },
  methods: {
    /**
     * 上传成功回调
     * @param {Array} fileList - 当前已上传的所有文件列表
     */
    onUploadSuccess(fileList) {
      console.log('Upload success:', fileList)
      // 在这里处理业务逻辑，例如将 fileList 中的 id 拼接到表单数据中
      // this.formData.attachmentIds = fileList.map(item => item.id).join(',')
    }
  }
}
</script>

<style scoped>
.file-upload-section {
  margin: 10px 0;
}
</style>
