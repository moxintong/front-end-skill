---
name: "vue3-js-architecture"
description: "构建标准化、可直接上手的 Vue3 (JavaScript) 项目架构。包含 Axios 封装、Pinia、Element Plus、SCSS、路由、分包压缩等工程化配置。在用户要求搭建或初始化 Vue3 项目时调用。"
---

# Vue3 标准化项目架构设计指南

本 Skill 旨在为您提供一套稳定、标准化且可直接上手的 Vue 3 + JavaScript 项目架构规范。当您需要从零搭建或重构 Vue 3 项目时，请参考以下设计细节和代码示例。

## 一、 项目基础规范

### 1. 目录结构 (模块化划分)
推荐采用以下目录结构，确保模块职责清晰：
```text
public/
└── config.js        # 外部静态配置文件 (window.appConfig)
src/
├── api/             # 网络请求模块 (Axios封装及各业务接口)
├── assets/          # 静态资源 (图片、全局 SCSS 样式)
├── components/      # 全局公共组件
├── layout/          # 页面基础布局
├── plugins/         # 插件独立挂载目录 (element.js, api.js, index.js)
├── router/          # 路由配置及守卫
├── store/           # 状态管理 (Pinia)
├── utils/           # 全局工具函数
├── views/           # 业务视图页面
├── App.vue          # 根组件
└── main.js          # 项目入口
```

### 2. 代码规范
- **不使用 TypeScript**：项目基于纯 JavaScript 编写。
- **ESLint & Prettier**：统一代码风格，在 `.eslintrc.cjs` 和 `.prettierrc` 中配置规则。

### 3. 环境区分
根目录通过 `.env` 文件区分环境：
- `.env.development`：开发环境配置 (`VITE_API_BASE_URL=/api`)
- `.env.test`：测试环境配置
- `.env.production`：生产环境配置

### 4. 运行环境
- **Node.js 版本**：强烈推荐使用 **Node.js v18.x 或 v20.x 及以上版本**，确保底层依赖（如 Vite 等工程化工具）能够正常运行。

---

## 二、 外部配置文件设计

为了避免打包时将配置写死，我们将其放在 `public` 目录下作为外部静态资源。在 `public/config.js` 中将配置挂载到 `window` 对象上，然后在 `index.html` 中引入，这样打包后依然可以随时修改。

```javascript
// public/config.js
window.appConfig = {
  // 项目标题
  title: 'Vue3 Standard App',
  // 请求超时时间
  timeout: 10000,
  // 基础请求前缀
  baseURL: '/api'
};
```

在 `index.html` 中引入该文件：

```html
<!-- index.html -->
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Vue3 App</title>
    <!-- 引入外部配置 -->
    <script src="/config.js"></script>
  </head>
  <body>
    <div id="app"></div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

使用时，直接从 `window.appConfig` 获取：
```javascript
const baseURL = window.appConfig.baseURL;
```

---

## 三、 工程化与 Vite 配置

配置 `vite.config.js`，包含别名设置、SCSS 预处理，以及打包构建优化（静态资源分包拆离、Terser 代码压缩、去除 console 等）：

```javascript
// vite.config.js
import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  
  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/assets/styles/variables.scss" as *;` // 全局 SCSS 变量
        }
      }
    },
    server: {
      port: 3000,
      proxy: {
        // 代理配置：请求 JSONPlaceholder 示例数据
        '/api': {
          target: 'https://jsonplaceholder.typicode.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, '')
        }
      }
    },
    build: {
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true, // 生产环境去除 console
          drop_debugger: true
        }
      },
      rollupOptions: {
        output: {
          // 静态资源分包
          manualChunks: {
            vue: ['vue', 'vue-router', 'pinia'],
            element: ['element-plus'],
            vendor: ['axios']
          },
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: 'assets/[ext]/[name]-[hash].[ext]'
        }
      }
    }
  };
});
```

---

## 四、 网络请求封装 (Axios)

基于 Axios 封装请求和响应拦截，以及统一的错误处理：

```javascript
// src/utils/request.js
import axios from 'axios';
import { ElMessage } from 'element-plus';

// 从全局对象获取配置
const { baseURL, timeout } = window.appConfig;

const service = axios.create({
  baseURL,
  timeout
});

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 动态获取 Token：开发环境可从本地存储获取，生产环境优先从全局配置或应用状态获取
    const token = import.meta.env.DEV 
      ? localStorage.getItem('token') 
      : (window.appConfig?.token || localStorage.getItem('token'));
      
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 拦截直接返回数据部分
    return response.data;
  },
  (error) => {
    // 统一错误处理
    const msg = error.response?.data?.message || error.message || '请求失败';
    ElMessage.error(msg);
    return Promise.reject(error);
  }
);

export default service;
```

### 2. 动态全局接口封装与插件挂载

在 `src/api/index.js` 中封装动态的 GET 和 POST 接口。在 Vue3 中，我们不再推荐挂载到 `window`，而是通过 `app.config.globalProperties` 挂载到 Vue 实例上。
为了保持入口文件 `main.js` 的整洁，我们在 `src/plugins` 文件夹中按功能将插件独立划分，并通过 `index.js` 统一导出：

```javascript
// src/api/index.js
import request from '@/utils/request';

// 封装动态 GET 请求接口
export const dynamicGet = (url, params) => request({ url, method: 'get', params });

// 封装动态 POST 请求接口
export const dynamicPost = (url, data) => request({ url, method: 'post', data });
```

```javascript
// src/plugins/element.js
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

export function setupElementPlus(app) {
  app.use(ElementPlus);
}
```

```javascript
// src/plugins/api.js
import { dynamicGet, dynamicPost } from '@/api';

export function setupGlobalApi(app) {
  // Vue3 推荐的全局挂载方式：在组件内可通过 proxy.$get 或 getCurrentInstance 获取
  app.config.globalProperties.$get = dynamicGet;
  app.config.globalProperties.$post = dynamicPost;
}
```

```javascript
// src/plugins/index.js
import { setupElementPlus } from './element';
import { setupGlobalApi } from './api';

export function setupPlugins(app) {
  setupElementPlus(app);
  setupGlobalApi(app);
}
```

```javascript
// src/main.js
import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import { createPinia } from 'pinia';
import { setupPlugins } from './plugins';

const app = createApp(App);

// 注册所有独立插件 (Element Plus、全局 API 挂载等)
setupPlugins(app);

app.use(createPinia());
app.use(router);

app.mount('#app');
```

---

## 五、 状态管理 (Pinia + 持久化)

使用 `pinia` 结合 `pinia-plugin-persistedstate` 实现状态持久化：

```javascript
// src/store/modules/user.js
import { defineStore } from 'pinia';

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: null,
    token: ''
  }),
  actions: {
    setUserInfo(info) {
      this.userInfo = info;
    },
    setToken(token) {
      this.token = token;
      localStorage.setItem('token', token);
    }
  },
  persist: true // 开启持久化
});
```

---

## 六、 路由守卫与页面实战示例

### 1. 路由配置及守卫

```javascript
// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router';
import NProgress from 'nprogress'; // 进度条插件
import 'nprogress/nprogress.css';

const routes = [
  {
    path: '/',
    redirect: '/user/1' // 默认重定向到用户1页面
  },
  {
    // 配置动态路由参数 :id
    path: '/user/:id',
    name: 'UserDetail',
    component: () => import('@/views/UserDetail.vue'),
    meta: { title: '用户详情', requiresAuth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 全局前置路由守卫
router.beforeEach((to, from, next) => {
  NProgress.start(); // 开启进度条
  
  // 路由拦截逻辑示例
  const token = localStorage.getItem('token');
  if (to.meta.requiresAuth && !token) {
    // 未登录时重定向到登录页 (假设有 /login)
    // next('/login'); 
    next(); // 示例中直接放行
  } else {
    // 设置页面标题
    document.title = to.meta.title || 'Vue3 App';
    next();
  }
});

router.afterEach(() => {
  NProgress.done(); // 关闭进度条
});

export default router;
```

### 2. 页面使用示例 (包含文件引用、状态使用、全局 API 调用及代理请求处理)

使用 JSONPlaceholder 作为外部可请求的接口，演示如何通过 Vue3 的全局属性 `$get` 获取用户数据。

```html
<!-- src/views/UserDetail.vue -->
<template>
  <div class="user-detail-container">
    <el-card class="box-card" v-loading="loading">
      <template #header>
        <div class="card-header">
          <span>用户信息详情</span>
          <el-button type="primary" @click="fetchUser">刷新数据</el-button>
        </div>
      </template>
      
      <!-- 渲染请求到的数据 -->
      <div v-if="userData">
        <p><strong>姓名:</strong> {{ userData.name }}</p>
        <p><strong>邮箱:</strong> {{ userData.email }}</p>
        <p><strong>公司:</strong> {{ userData.company?.name }}</p>
        
        <el-divider />
        <!-- 演示 Pinia 状态的使用 -->
        <p><strong>本地状态存储Token:</strong> {{ userStore.token || '无' }}</p>
      </div>
      <el-empty v-else description="暂无数据" />
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, getCurrentInstance } from 'vue';
import { useRoute } from 'vue-router'; // 引入路由 Hook
import { useUserStore } from '@/store/modules/user'; // 引入 Pinia 状态
import { ElMessage } from 'element-plus';

// 获取 Vue 实例上下文，用于访问全局挂载的方法
const { proxy } = getCurrentInstance();

// 初始化路由和状态
const route = useRoute();
const userStore = useUserStore();

// 定义响应式数据
const loading = ref(false);
const userData = ref(null);

/**
 * 核心逻辑：获取当前路由参数对应的用户数据
 */
const fetchUser = async () => {
  // 获取路由参数 :id
  const userId = route.params.id;
  if (!userId) return;

  try {
    loading.value = true;
    // 发起网络请求 (会被 proxy 代理到 https://jsonplaceholder.typicode.com/users/:id)
    // 调用挂载在 globalProperties 上的 $get 接口
    const res = await proxy.$get(`/users/${userId}`);
    // 处理数据
    userData.value = res;
    ElMessage.success('数据加载成功！');
  } catch (error) {
    console.error('获取用户数据失败', error);
  } finally {
    loading.value = false;
  }
};

// 页面挂载时请求数据
onMounted(() => {
  // 模拟设置一个 token 用于状态展示
  if (!userStore.token) {
    userStore.setToken('mock_token_123456');
  }
  fetchUser();
});

// 监听路由参数变化，处理在同一页面切换参数的情况
watch(
  () => route.params.id,
  (newId) => {
    if (newId) fetchUser();
  }
);
</script>

<style lang="scss" scoped>
.user-detail-container {
  padding: 20px;
  max-width: 600px;
  margin: 0 auto;

  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
```

---

## 总结
通过以上规范，项目已具备了完整的：
1. **统一架构与运行环境**：明确 Node.js 运行版本，支持 ESLint + Prettier + SCSS 统一代码风格。
2. **环境及工程化处理**：支持外部静态配置 (window 引入避免打包写死)、Vite 别名、静态资源拆离及 Terser 压缩优化打包。
3. **可靠的数据流转**：Axios 动态接口封装并挂载至全局（任意文件直接调用 URL）+ Pinia 状态持久化。
4. **健全的路由机制**：支持动态路由、路由守卫与进度条。
5. **UI 组件库集成**：全局引入 Element Plus，开箱即用并结合业务场景进行数据渲染。