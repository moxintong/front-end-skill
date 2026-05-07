# Vue3 代码优化使用示例

## 示例 1: 组件优化 - 使用 shallowRef

### 优化前
```vue
<template>
  <div class="user-list">
    <div v-for="user in users" :key="user.id">
      <h3>{{ user.name }}</h3>
      <p>{{ user.email }}</p>
      <p>{{ user.age }} 岁</p>
      <p>{{ user.address.city }}, {{ user.address.country }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const users = ref([]);

onMounted(async () => {
  const response = await fetch('/api/users');
  users.value = await response.json();
});
</script>
```

### 优化后
```vue
<template>
  <div class="user-list">
    <div
      v-for="user in users"
      :key="user.id"
      v-memo="[user.id, user.name, user.email]"
    >
      <h3>{{ user.name }}</h3>
      <p>{{ user.email }}</p>
      <p>{{ user.age }} 岁</p>
      <p>{{ user.address.city }}, {{ user.address.country }}</p>
    </div>
  </div>
</template>

<script setup>
import { shallowRef, onMounted } from 'vue';

const users = shallowRef([]);

onMounted(async () => {
  const response = await fetch('/api/users');
  users.value = await response.json();
});
</script>
```

## 示例 2: 组件优化 - 使用 markRaw

### 优化前
```typescript
import { ref } from 'vue';
import * as echarts from 'echarts';

// ❌ 第三方库实例被转为响应式
const chartInstance = ref(echarts.init(dom));
```

### 优化后
```typescript
import { ref, markRaw } from 'vue';
import * as echarts from 'echarts';

// ✅ 标记为原始对象，跳过响应式转换
const chartInstance = ref(markRaw(echarts.init(dom)));
```

## 示例 3: 组件优化 - 使用 computed 缓存计算结果

### 优化前
```typescript
import { ref } from 'vue';

const list = ref([1, 2, 3, 4, 5]);

// ❌ 每次渲染都重新计算
const evenList = () => list.value.filter(item => item % 2 === 0);
```

### 优化后
```typescript
import { ref, computed } from 'vue';

const list = ref([1, 2, 3, 4, 5]);

// ✅ 缓存计算结果，依赖不变不重新计算
const evenList = computed(() => list.value.filter(item => item % 2 === 0));
```

## 示例 4: 列表渲染优化 - 使用 v-memo

```vue
<template>
  <div class="list">
    <div
      v-for="item in list"
      :key="item.id"
      v-memo="[item.id, item.name]"
      class="list-item"
    >
      <h3>{{ item.name }}</h3>
      <p>{{ item.description }}</p>
    </div>
  </div>
</template>
```

## 示例 5: 列表渲染优化 - 虚拟滚动

### 优化前
```vue
<template>
  <div class="large-list" style="height: 500px; overflow-y: auto;">
    <div v-for="item in items" :key="item.id">
      <h3>{{ item.title }}</h3>
      <p>{{ item.description }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const items = ref([]);

onMounted(() => {
  // 生成 10000 条数据
  for (let i = 0; i < 10000; i++) {
    items.value.push({
      id: i,
      title: `Item ${i}`,
      description: `Description for item ${i}`
    });
  }
});
</script>
```

### 优化后
```vue
<template>
  <div 
    class="large-list" 
    style="height: 500px; overflow-y: auto; position: relative;"
    @scroll="handleScroll"
  >
    <div 
      class="virtual-list" 
      :style="offsetStyle"
    >
      <div 
        v-for="item in visibleList" 
        :key="item.id"
        style="height: 50px; border-bottom: 1px solid #eee; padding: 10px;"
      >
        <h3>{{ item.title }}</h3>
        <p>{{ item.description }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useVirtualList } from '@/composables/useVirtualList';

const items = ref([]);

onMounted(() => {
  // 生成 10000 条数据
  for (let i = 0; i < 10000; i++) {
    items.value.push({
      id: i,
      title: `Item ${i}`,
      description: `Description for item ${i}`
    });
  }
});

const { visibleList, offsetStyle, handleScroll } = useVirtualList(
  items,
  50, // 每项高度
  500 // 容器高度
);
</script>
```

## 示例 6: 异步组件与懒加载 - 路由懒加载

```typescript
// router/index.ts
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
      // 使用 webpackChunkName 指定打包后的文件名
      component: () => import(/* webpackChunkName: "about" */ '@/views/About.vue'),
    },
    {
      path: '/heavy',
      name: 'Heavy',
      // 预加载 - 空闲时加载
      component: () => import(/* webpackPrefetch: true */ '@/views/Heavy.vue'),
    },
  ],
});
```

## 示例 7: 异步组件与懒加载 - 组件异步加载

### 优化前
```vue
<template>
  <div class="dashboard">
    <HeavyChart />
    <HeavyTable />
    <HeavyMap />
  </div>
</template>

<script setup>
import HeavyChart from '@/components/HeavyChart.vue';
import HeavyTable from '@/components/HeavyTable.vue';
import HeavyMap from '@/components/HeavyMap.vue';
</script>
```

### 优化后
```vue
<template>
  <div class="dashboard">
    <HeavyChart v-if="showChart" />
    <HeavyTable v-if="showTable" />
    <HeavyMap v-if="showMap" />
    <div class="controls">
      <button @click="showChart = true">加载图表</button>
      <button @click="showTable = true">加载表格</button>
      <button @click="showMap = true">加载地图</button>
    </div>
  </div>
</template>

<script setup>
import { defineAsyncComponent, ref } from 'vue';

// 异步加载重型组件
const HeavyChart = defineAsyncComponent({
  loader: () => import('@/components/HeavyChart.vue'),
  loadingComponent: () => import('@/components/ChartSkeleton.vue'),
  errorComponent: () => import('@/components/ErrorFallback.vue'),
  delay: 200,
  timeout: 3000,
});

const showChart = ref(false);
</script>
```

## 示例 8: 事件处理优化 - 使用 v-once 和 v-pre

```vue
<template>
  <div>
    <!-- v-once: 只渲染一次，后续更新跳过 -->
    <h1 v-once>{{ staticTitle }}</h1>
    
    <!-- v-pre: 跳过编译，显示原始 Mustache 标签 -->
    <code v-pre>{{ 这里的内容不会被编译 }}</code>
  </div>
</template>
```

## 示例 9: 事件处理优化 - 防抖和节流

### 防抖示例
```typescript
// composables/useDebounce.ts
import { ref, watch } from 'vue';

/**
 * 防抖函数
 * @param value 响应式值
 * @param delay 延迟时间
 */
export function useDebounce<T>(value: Ref<T>, delay: number = 300) {
  const debouncedValue = ref(value.value);
  let timeoutId: ReturnType<typeof setTimeout>;
  
  watch(value, (newValue) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      debouncedValue.value = newValue;
    }, delay);
  });
  
  return debouncedValue;
}

// 使用示例
const searchText = ref('');
const debouncedSearchText = useDebounce(searchText, 500);

// 监听防抖后的值触发搜索
watch(debouncedSearchText, (val) => {
  performSearch(val);
});
```

### 节流示例
```typescript
// composables/useThrottle.ts
import { ref } from 'vue';

/**
 * 节流函数
 * @param fn 要节流的函数
 * @param limit 时间限制
 */
export function useThrottle<T extends (...args: any[]) => any>(
  fn: T,
  limit: number = 100
) {
  let inThrottle = false;
  
  return function (this: ThisParameterType<T>, ...args: Parameters<T>) {
    if (!inThrottle) {
      fn.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

// 使用示例
const handleScroll = useThrottle((e: Event) => {
  console.log('滚动位置:', (e.target as HTMLElement).scrollTop);
}, 100);
```

## 示例 10: 内存管理优化 - 清理副作用

```typescript
// composables/useEventListener.ts
import { onMounted, onUnmounted } from 'vue';

export function useEventListener(
  target: EventTarget,
  event: string,
  callback: EventListener
) {
  onMounted(() => {
    target.addEventListener(event, callback);
  });
  
  onUnmounted(() => {
    target.removeEventListener(event, callback);
  });
}

// composables/useInterval.ts
export function useInterval(callback: () => void, delay: number) {
  let timer: ReturnType<typeof setInterval>;
  
  onMounted(() => {
    timer = setInterval(callback, delay);
  });
  
  onUnmounted(() => {
    clearInterval(timer);
  });
}
```

## 示例 11: 内存管理优化 - 清理第三方实例

```typescript
import { ref, onMounted, onUnmounted, markRaw } from 'vue';
import * as echarts from 'echarts';

export function useECharts() {
  const chartRef = ref<HTMLDivElement>();
  const chartInstance = ref<echarts.ECharts | null>(null);
  
  const initChart = (option: echarts.EChartsOption) => {
    if (chartRef.value) {
      // 使用 markRaw 避免响应式转换
      chartInstance.value = markRaw(echarts.init(chartRef.value));
      chartInstance.value.setOption(option);
    }
  };
  
  const updateChart = (option: echarts.EChartsOption) => {
    chartInstance.value?.setOption(option);
  };
  
  const resizeChart = () => {
    chartInstance.value?.resize();
  };
  
  onUnmounted(() => {
    // 销毁实例，释放内存
    chartInstance.value?.dispose();
    chartInstance.value = null;
  });
  
  return {
    chartRef,
    initChart,
    updateChart,
    resizeChart,
  };
}
```

## 示例 12: 状态管理优化 - Pinia Store 优化

```typescript
// stores/user.ts
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export const useUserStore = defineStore('user', () => {
  // State
  const userInfo = ref<UserInfo | null>(null);
  const permissions = ref<string[]>([]);
  
  // Getters - 使用 computed 缓存
  const isLoggedIn = computed(() => !!userInfo.value);
  const hasPermission = computed(() => {
    return (permission: string) => permissions.value.includes(permission);
  });
  
  // Actions
  const setUserInfo = (info: UserInfo) => {
    userInfo.value = info;
  };
  
  const clearUserInfo = () => {
    userInfo.value = null;
    permissions.value = [];
  };
  
  return {
    userInfo,
    permissions,
    isLoggedIn,
    hasPermission,
    setUserInfo,
    clearUserInfo,
  };
});
```

## 示例 13: 状态管理优化 - 选择性订阅 State

### 优化前
```typescript
import { useUserStore } from '@/stores/user';

// ❌ 直接解构会失去响应性，且订阅整个 store
const { userInfo, permissions } = useUserStore();
```

### 优化后
```typescript
import { storeToRefs } from 'pinia';
import { useUserStore } from '@/stores/user';

// ✅ 使用 storeToRefs 保持响应性，只订阅需要的 state
const userStore = useUserStore();
const { userInfo, permissions } = storeToRefs(userStore);

// 方法可以直接解构
const { setUserInfo } = userStore;
```

## 示例 14: 性能指标监控

```typescript
// 监控核心 Web 指标
import { onMounted } from 'vue';

export function usePerformanceMonitor() {
  onMounted(() => {
    // LCP (Largest Contentful Paint)
    new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      console.log('LCP:', lastEntry.startTime);
    }).observe({ entryTypes: ['largest-contentful-paint'] });
    
    // FID (First Input Delay)
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const delay = entry.processingStart - entry.startTime;
        console.log('FID:', delay);
      }
    }).observe({ entryTypes: ['first-input'] });
    
    // CLS (Cumulative Layout Shift)
    let clsValue = 0;
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      }
      console.log('CLS:', clsValue);
    }).observe({ entryTypes: ['layout-shift'] });
  });
}
```