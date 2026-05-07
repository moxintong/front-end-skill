<template>
  <div class="no-permission">
    <img class="no-permission__image" src="@/assets/404/404.png" alt="无权限" />
    <div class="no-permission__title">{{ title }}</div>
    <div class="no-permission__desc">{{ description }}</div>
    <el-button type="primary" @click="$emit('back')">返回上一页</el-button>
  </div>
</template>

<script>
export default {
  name: 'NoPermission',
  props: {
    title: {
      type: String,
      default: '暂无访问权限',
    },
    description: {
      type: String,
      default: '当前账号未开通此页面权限，请联系管理员处理。',
    },
  },
}
</script>

