<template>
  <div class="page-error">
    <div class="page-error__media">
      <img class="page-error__main" src="@/assets/404/404.png" alt="页面异常" />
    </div>
    <div class="page-error__content">
      <div class="page-error__title">{{ title }}</div>
      <div class="page-error__desc">{{ description }}</div>
      <div class="page-error__actions">
        <el-button type="primary" @click="$emit('retry')">重新加载</el-button>
        <el-button @click="$emit('back')">返回上一页</el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PageError',
  props: {
    title: {
      type: String,
      default: '页面加载失败',
    },
    description: {
      type: String,
      default: '接口异常或数据不可用，请稍后重试。',
    },
  },
}
</script>

