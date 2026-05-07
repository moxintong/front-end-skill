# API 参考

在将 Vue2 重构为 Vue3 Composition API 时，常用的 API 参考如下：

## 响应式 API

- `ref()`: 接受一个内部值并返回一个响应式且可变的 ref 对象。
- `reactive()`: 返回对象的响应式副本。
- `computed()`: 接受一个 getter 函数，并根据 getter 的返回值返回一个不可变的响应式 ref 对象。
- `watch()`: 侦听一个或多个响应式数据源，并在数据源变化时调用所给的回调函数。

## 生命周期钩子

- `onMounted()`: 注册一个回调函数，在组件挂载完成后执行。
- `onUpdated()`: 注册一个回调函数，在组件因为响应式状态变更而更新其 DOM 树之后调用。
- `onUnmounted()`: 注册一个回调函数，在组件实例被卸载之后调用。

## 宏 (仅在 `<script setup>` 中可用)

- `defineProps()`: 用于声明组件的 props。
- `defineEmits()`: 用于声明组件触发的自定义事件。
- `defineExpose()`: 用于显式指定在 `<script setup>` 组件中要暴露出去的属性。