# CardGrid 使用示例

## 简单用法

```vue
<template>
  <div>
    <card-grid :items="list" :columns="4" :gap="16" @item-click="onItemClick" />
  </div>
</template>

<script>
import CardGrid from '../templates/card-grid.vue'

export default {
  components: { CardGrid },
  data() {
    return {
      list: [
        { id: 1, title: '示例一', desc: '描述信息 A' },
        { id: 2, title: '示例二', desc: '描述信息 B' }
      ]
    }
  },
  methods: {
    onItemClick(item, index) {
      this.$message.success(`点击第 ${index + 1} 张卡片：${item.title}`)
    }
  }
}
</script>
```

## 自定义卡片内容

```vue
<template>
  <card-grid :items="list" :columns="3" :gap="20">
    <template #item="{ item }">
      <div class="custom-card">
        <div class="title">{{ item.name }}</div>
        <div class="meta">{{ item.status }}</div>
        <div class="desc">{{ item.remark }}</div>
      </div>
    </template>
    <template #empty>
      <div class="empty">暂无数据</div>
    </template>
  </card-grid>
  </template>

<script>
import CardGrid from '../templates/card-grid.vue'

export default {
  components: { CardGrid },
  data() {
    return {
      list: [
        { id: 1, name: '卡片A', status: '启用', remark: '备注说明 A' },
        { id: 2, name: '卡片B', status: '停用', remark: '备注说明 B' }
      ]
    }
  }
}
</script>
```

