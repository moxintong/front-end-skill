# 使用示例

这是一个展示如何将 Vue2 Options API 组件重构为 Vue3 Composition API 的示例。

## 重构前 (Vue2 Options API)

```vue
<template>
  <div>
    <h1>{{ title }}</h1>
    <button @click="increment">Count: {{ count }}</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      title: 'Counter',
      count: 0
    }
  },
  methods: {
    increment() {
      this.count++
    }
  }
}
</script>
```

## 重构后 (Vue3 Composition API)

```vue
<template>
  <div>
    <h1>{{ title }}</h1>
    <button @click="increment">Count: {{ count }}</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const title = ref('Counter')
const count = ref(0)

const increment = () => {
  count.value++
}
</script>
```