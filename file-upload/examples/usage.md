# 附件上传组件使用示例

## 示例 1：上传身份证（单图、裁剪、预览）

**输入（Input）：**
用户想要一个上传身份证的区域，只能上传一张图片，必须裁剪，尺寸为 320x180。

**输出（Output）：**

```vue
<template>
  <div class="upload-container">
    <file-upload v-bind="uploadOptions" @successCallback="handleUploadSuccess" />
  </div>
</template>

<script>
import fileUpload from '@/submodules/file-upload/views/index.vue'

export default {
  components: {
    fileUpload
  },
  data() {
    return {
      uploadOptions: {
        buttonText: '上传身份证',
        multiple: false,
        limit: 1,
        allowedExtensions: ['jpg', 'png', 'jpeg'],
        maxFileSize: 5,
        isAutoCrop: true,
        autoCropWidth: 320,
        autoCropHeight: 180,
        fixedNumber: [16, 9],
        otherData: {
          type: 'id_card'
        },
        fileList: []
      }
    }
  },
  methods: {
    handleUploadSuccess(fileList) {
      console.log('上传成功，文件列表：', fileList)
      // 处理上传后的逻辑，如保存文件ID
    }
  }
}
</script>
```

## 示例 2：上传多份文档（多选、无裁剪、支持预览）

**输入（Input）：**
用户需要上传多个 PDF 或 Word 文档，不需要裁剪，最多允许上传 5 个文件。

**输出（Output）：**

```vue
<template>
  <div class="upload-container">
    <file-upload v-bind="docUploadOptions" @successCallback="handleDocUploadSuccess" />
  </div>
</template>

<script>
import fileUpload from '@/submodules/file-upload/views/index.vue'

export default {
  components: {
    fileUpload
  },
  data() {
    return {
      docUploadOptions: {
        buttonText: '上传文档',
        multiple: true,
        limit: 5,
        allowedExtensions: ['pdf', 'doc', 'docx', 'xls', 'xlsx'],
        maxFileSize: 10,
        isAutoCrop: false, // 文档不需要裁剪
        fileList: [],
        showLimitTooltip: true, // 显示数量提示
        showSizeTooltip: true // 显示大小提示
      }
    }
  },
  methods: {
    handleDocUploadSuccess(fileList) {
      console.log('文档上传成功：', fileList)
      // 更新业务数据中的附件ID列表
    }
  }
}
</script>
```
