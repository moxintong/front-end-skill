# export-module 组件使用示例

## 示例 1：简单的同步导出按钮

**输入（Input）：**
用户需要在用户列表页面添加一个“导出用户”按钮，导出编码为 `UserList_Export`，没有特殊限制。

**输出（Output）：**

```vue
<template>
  <div class="user-list-page">
    <div class="actions">
      <!-- 简单导出按钮 -->
      <export-button :code="'UserList_Export'" />
    </div>
    <el-table :data="tableData">
      <!-- ... -->
    </el-table>
  </div>
</template>

<script>
import ExportButton from '@/submodules/export-v1.0/export-button.vue'

export default {
  components: {
    ExportButton
  },
  data() {
    return {
      tableData: []
    }
  }
}
</script>
```

## 示例 2：带过滤条件的异步导出与任务列表

**输入（Input）：**
用户需要在日志查询页面导出查询结果，因为数据量大需要异步导出。
导出编码为 `SystemLog_Async`。
必须选择时间范围才能导出，否则提示“请选择时间范围”。
同时需要在页面上显示导出任务列表入口，任务列表地址为 `/task-list`。

**输出（Output）：**

```vue
<template>
  <div class="log-page">
    <div class="filter-bar">
      <el-date-picker v-model="dateRange" type="daterange" placeholder="选择日期范围" />
      <el-input v-model="keyword" placeholder="关键字搜索" />
      
      <!-- 导出按钮与任务列表 -->
      <div class="export-actions">
        <export-button v-bind="exportConfig" />
        <export-button-list :src="taskListSrc" />
      </div>
    </div>
    
    <!-- 表格内容 -->
  </div>
</template>

<script>
import ExportButton from '@/submodules/export-v1.0/export-button.vue'
import ExportButtonList from '@/submodules/export-v1.0/export-button-list.vue'

export default {
  components: {
    ExportButton,
    ExportButtonList
  },
  data() {
    return {
      dateRange: [],
      keyword: '',
      taskListSrc: '/task-list' // 实际项目中可能通过配置获取
    }
  },
  computed: {
    exportConfig() {
      // 动态计算导出配置
      const hasDate = this.dateRange && this.dateRange.length > 0
      
      return {
        code: 'SystemLog_Async',
        isCanExport: hasDate,
        notAllowedExportText: '请先选择时间范围',
        extraParams: {
          startDate: hasDate ? this.dateRange[0] : null,
          endDate: hasDate ? this.dateRange[1] : null,
          keyword: this.keyword
        },
        buttonName: '导出日志'
      }
    }
  }
}
</script>
```
