<template>
  <div class="state-container" :style="{ minHeight }">
    <div v-if="loading" class="state-panel is-loading">
      <div class="skeleton-line is-title"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line is-short"></div>
    </div>

    <div v-else-if="error" class="state-panel is-error">
      <div class="state-title">{{ errorTitle }}</div>
      <div class="state-desc">{{ errorText }}</div>
      <el-button type="primary" plain @click="$emit('retry')">重新加载</el-button>
    </div>

    <div v-else-if="empty" class="state-panel is-empty">
      <div class="state-title">{{ emptyTitle }}</div>
      <div class="state-desc">{{ emptyText }}</div>
    </div>

    <slot v-else />
  </div>
</template>

<script>
export default {
  name: 'StateContainer',
  props: {
    loading: Boolean,
    error: Boolean,
    empty: Boolean,
    minHeight: {
      type: String,
      default: '240px',
    },
    emptyTitle: {
      type: String,
      default: '暂无数据',
    },
    emptyText: {
      type: String,
      default: '当前暂无可展示内容',
    },
    errorTitle: {
      type: String,
      default: '加载失败',
    },
    errorText: {
      type: String,
      default: '数据加载失败，请稍后重试',
    },
  },
}
</script>

