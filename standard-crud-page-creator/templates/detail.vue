<template>
  <el-form label-width="100px" :model="item">
    <!-- 详情字段 -->
  </el-form>
</template>

<script>
export default {
  name: 'Detail',
  props: {
    item: {
      type: Object,
      default: () => ({})
    }
  }
}
</script>