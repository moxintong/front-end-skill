# Vue3 性能优化 API 参考

## 响应式 API

### shallowRef

**功能**: 创建一个浅层响应式引用，只追踪引用本身的变化，不追踪其内部值的变化。

**使用场景**: 当你有一个大型对象或数组，只需要在替换整个对象时触发响应式更新，而不需要追踪内部属性的变化。

**示例**:
```typescript
import { shallowRef } from 'vue';

const largeList = shallowRef([
  { id: 1, name: 'Item 1', data: { /* 嵌套数据 */ } },
  { id: 2, name: 'Item 2', data: { /* 嵌套数据 */ } },
]);

// 触发响应式更新
largeList.value = newList;
```

### shallowReactive

**功能**: 创建一个浅层响应式对象，只追踪对象顶层属性的变化，不追踪嵌套属性的变化。

**使用场景**: 当你有一个大型对象，只需要追踪顶层属性的变化，而不需要追踪嵌套属性的变化。

**示例**:
```typescript
import { shallowReactive } from 'vue';

const user = shallowReactive({
  name: 'John',
  age: 30,
  address: {
    city: 'New York',
    country: 'USA'
  }
});

// 触发响应式更新
user.name = 'Jane';

// 不会触发响应式更新
user.address.city = 'Los Angeles';
```

### markRaw

**功能**: 标记一个对象为原始对象，跳过响应式转换。

**使用场景**: 当你有一个第三方库实例或其他不需要响应式的对象，避免 Vue 对其进行响应式转换，提高性能。

**示例**:
```typescript
import { markRaw, ref } from 'vue';
import * as echarts from 'echarts';

// 标记为原始对象，跳过响应式转换
const chartInstance = ref(markRaw(echarts.init(dom)));
```

### computed

**功能**: 创建一个计算属性，缓存计算结果，只有当依赖变化时才重新计算。

**使用场景**: 当你需要基于响应式数据进行计算，且计算结果会被多次使用时。

**示例**:
```typescript
import { ref, computed } from 'vue';

const list = ref([1, 2, 3, 4, 5]);

// 缓存计算结果
const evenList = computed(() => list.value.filter(item => item % 2 === 0));
```

## 模板指令

### v-memo

**功能**: 缓存模板片段，只有当依赖的表达式变化时才重新渲染。

**使用场景**: 当你有一个列表，其中每个项的渲染成本较高，且只有部分属性会变化时。

**示例**:
```vue
<template>
  <div v-for="item in list" :key="item.id" v-memo="[item.id, item.name]">
    <h3>{{ item.name }}</h3>
    <p>{{ item.description }}</p>
  </div>
</template>
```

### v-once

**功能**: 只渲染元素或组件一次，后续更新会跳过。

**使用场景**: 当你有一个静态内容，不会随数据变化而变化时。

**示例**:
```vue
<template>
  <h1 v-once>{{ staticTitle }}</h1>
</template>
```

### v-pre

**功能**: 跳过元素及其子元素的编译过程，显示原始的 Mustache 标签。

**使用场景**: 当你需要在模板中显示原始的 Mustache 标签，而不是让 Vue 编译它们时。

**示例**:
```vue
<template>
  <code v-pre>{{ 这里的内容不会被编译 }}</code>
</template>
```

## 异步组件

### defineAsyncComponent

**功能**: 创建一个异步组件，按需加载组件代码。

**使用场景**: 当你有一个重型组件，不需要在初始加载时就加载，或者需要根据条件动态加载时。

**示例**:
```typescript
import { defineAsyncComponent } from 'vue';

const HeavyChart = defineAsyncComponent({
  loader: () => import('@/components/HeavyChart.vue'),
  loadingComponent: () => import('@/components/ChartSkeleton.vue'),
  errorComponent: () => import('@/components/ErrorFallback.vue'),
  delay: 200,
  timeout: 3000,
});
```

## 路由懒加载

**功能**: 按需加载路由组件，减少初始包体积。

**使用场景**: 当你有多个页面，不需要在初始加载时就加载所有页面的代码时。

**示例**:
```typescript
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/Home.vue'),
    },
    {
      path: '/about',
      name: 'About',
      component: () => import(/* webpackChunkName: "about" */ '@/views/About.vue'),
    },
  ],
});
```

## Pinia 优化

### storeToRefs

**功能**: 将 Pinia store 中的 state 转换为响应式引用，保持响应性的同时只订阅需要的状态。

**使用场景**: 当你只需要 store 中的部分状态，而不是整个 store 时。

**示例**:
```typescript
import { storeToRefs } from 'pinia';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();
const { userInfo, permissions } = storeToRefs(userStore);
const { setUserInfo } = userStore;
```

## 生命周期钩子

### onMounted

**功能**: 组件挂载后执行。

**使用场景**: 当你需要在组件挂载后执行一些操作，如初始化第三方库、添加事件监听器等。

**示例**:
```typescript
import { onMounted, onUnmounted } from 'vue';

onMounted(() => {
  window.addEventListener('resize', handleResize);
});

onUnmounted(() => {
  window.removeEventListener('resize', handleResize);
});
```

### onUnmounted

**功能**: 组件卸载前执行。

**使用场景**: 当你需要在组件卸载前清理一些资源，如移除事件监听器、销毁第三方库实例等。

**示例**:
```typescript
import { onMounted, onUnmounted } from 'vue';

let timer;

onMounted(() => {
  timer = setInterval(() => {
    console.log('Tick');
  }, 1000);
});

onUnmounted(() => {
  clearInterval(timer);
});
```

## 性能监控

### PerformanceObserver

**功能**: 监控性能指标，如 LCP、FID、CLS 等。

**使用场景**: 当你需要监控应用的性能指标，以便进行优化时。

**示例**:
```typescript
import { onMounted } from 'vue';

export function usePerformanceMonitor() {
  onMounted(() => {
    // 监控 LCP
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      console.log('LCP:', lastEntry.startTime);
    }).observe({ entryTypes: ['largest-contentful-paint'] });
  });
}
```