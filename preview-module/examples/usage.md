# preview-module 组件使用示例

## 示例 1：通过路由跳转预览（推荐）

**输入（Input）：**
用户需要在“文件列表”页面点击文件名后，跳转到预览页面查看文件内容。

**输出（Output）：**

```vue
<template>
  <div class="file-list">
    <el-table :data="fileList">
      <el-table-column label="文件名" prop="name">
        <template slot-scope="scope">
          <!-- 点击文件名预览 -->
          <a class="link" @click="handlePreview(scope.row)">{{ scope.row.name }}</a>
        </template>
      </el-table-column>
      <!-- ... -->
    </el-table>
  </div>
</template>

<script>
export default {
  data() {
    return {
      fileList: [
        { id: '123', name: '需求文档.docx', type: 'docx' },
        { id: '456', name: '系统设计.pdf', type: 'pdf' }
      ]
    }
  },
  methods: {
    handlePreview(file) {
      // 使用 push 跳转到 preview-file 路由
      this.$router.push({
        path: '/preview-file',
        query: {
          file_id: file.id,
          name: file.name
          // 可选：如果需要自定义下载接口，可传 src
          // src: `/api/files/download?id=${file.id}`
        }
      })
    }
  }
}
</script>

<style scoped>
.link {
  color: #409EFF;
  cursor: pointer;
}
</style>
```

## 示例 2：组件内嵌预览（较少用，但支持）

**输入（Input）：**
用户需要在“文档详情”页面的右侧区域直接显示 PDF 内容，而不是跳转页面。

**输出（Output）：**

```vue
<template>
  <div class="doc-detail">
    <div class="info">
      <!-- 文档信息 -->
    </div>
    <div class="preview-area">
      <!-- 内嵌预览组件 -->
      <view-file 
        v-if="currentFile.type"
        :id="currentFile.id" 
        :name="currentFile.name" 
        :fileType="currentFile.type"
        :src="currentFile.downloadUrl"
        type="component" 
      />
    </div>
  </div>
</template>

<script>
import ViewFile from '@/submodules/preview-file/views/view-file/index.vue'

export default {
  components: {
    ViewFile
  },
  data() {
    return {
      currentFile: {
        id: '789',
        name: '操作手册.pdf',
        type: 'pdf',
        downloadUrl: '/api/manual/download/789'
      }
    }
  }
}
</script>

<style scoped>
.doc-detail {
  display: flex;
  height: 100vh;
}
.preview-area {
  flex: 1;
  overflow: hidden;
}
</style>
```
