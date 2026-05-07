# import-module 组件使用示例

## 示例 1：基础批量导入按钮

**输入（Input）：**
用户需要在“用户管理”页面添加一个“批量导入”按钮，导入配置编码为 `UserImport`。

**输出（Output）：**

```vue
<template>
  <div class="user-manage">
    <div class="header-actions">
      <!-- 批量导入按钮 -->
      <import-button :code="'UserImport'" @closeBaseDialog="handleImportClose" />
    </div>
    <el-table :data="userList">
      <!-- 表格内容 -->
    </el-table>
  </div>
</template>

<script>
import ImportButton from '@/submodules/import/views/import-button.vue'

export default {
  components: {
    ImportButton
  },
  data() {
    return {
      userList: []
    }
  },
  methods: {
    // 导入弹窗关闭时的回调，isRefresh 为 true 表示导入成功需要刷新列表
    handleImportClose(isRefresh) {
      if (isRefresh) {
        this.fetchUserList()
      }
    },
    fetchUserList() {
      // 获取用户列表逻辑
    }
  }
}
</script>
```

## 示例 2：带参数的文本链接形式导入

**输入（Input）：**
用户需要在某个特定的项目详情页导入任务，导入配置编码为 `ProjectTaskImport`。
需要传递当前项目 ID 作为参数（`projectId=123`）。
按钮展现形式为文本链接，文字为“导入任务”。

**输出（Output）：**

```vue
<template>
  <div class="project-detail">
    <div class="toolbar">
      <span>任务列表</span>
      <!-- 文本链接形式的导入 -->
      <import-button 
        :code="'ProjectTaskImport'" 
        :otherReqInfo="`projectId=${projectId}`"
        :buttonText="'导入任务'"
        :buttonTypeText="'text'"
        @closeBaseDialog="refreshTaskList"
      />
    </div>
    <!-- 任务列表组件 -->
  </div>
</template>

<script>
import ImportButton from '@/submodules/import/views/import-button.vue'

export default {
  components: {
    ImportButton
  },
  data() {
    return {
      projectId: '123'
    }
  },
  methods: {
    refreshTaskList(shouldRefresh) {
      if (shouldRefresh) {
        console.log('导入完成，刷新任务列表...')
        // 刷新列表逻辑
      }
    }
  }
}
</script>
```
