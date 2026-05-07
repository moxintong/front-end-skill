# 输出示例

产出结构清晰、命名一致的 Vue2 单文件组件。

```vue
<template>
  <div class="standard-card">
    <h1 class="standard-card__title">{{ title }}</h1>
    <button class="standard-card__action" @click="handleClick">操作</button>
  </div>
</template>

<script>
export default {
  name: 'StandardCard',
  props: {
    title: {
      type: String,
      default: '',
    },
  },
  data() {
    return {
      loading: false,
    }
  },
  methods: {
    handleClick() {
      this.$emit('action-click')
    },
  },
}
</script>

<style scoped>
.standard-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
</style>
```
