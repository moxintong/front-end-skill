<template>
  <el-form
    ref="form"
    :model="form"
    :rules="rules"
    label-width="100px"
  >
    <!-- 表单字段 -->
  </el-form>
</template>

<script>
export default {
  name: 'AddEdit',
  props: {
    item: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      form: { ...this.item },
      rules: {}
    }
  },
  watch: {
    item: {
      handler(val) {
        this.form = { ...val }
      },
      deep: true
    }
  },
  methods: {
    validateForm() {
      return new Promise((resolve) => {
        this.$refs.form.validate((valid) => {
          resolve(valid)
        })
      })
    }
  }
}
</script>