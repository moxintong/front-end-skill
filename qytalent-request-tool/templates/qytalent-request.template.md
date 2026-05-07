# qytalent（管理端）页面内请求模板

## GET 模板（推荐：失败统一 throw，走 catch）

```js
export default {
  data() {
    return {
      loading: false,
      list: []
    }
  },
  methods: {
    async fetchList(params) {
      this.loading = true
      try {
        const res = await this.$API.dynamicGet('/xxx.do?action=list', params)
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || res?.msg || '请求失败')
        }
        this.list = Array.isArray(res.data) ? res.data : []
      } catch (error) {
        console.error(error)
        this.list = []
        this.$message?.error?.('获取失败')
      } finally {
        this.loading = false
      }
    }
  }
}
```

## POST 模板（表单/默认 Content-Type）

```js
export default {
  data() {
    return {
      submitting: false
    }
  },
  methods: {
    async submitForm(payload) {
      this.submitting = true
      try {
        const res = await this.$API.dynamicPost('/xxx.do?action=save', payload)
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || res?.msg || '请求失败')
        }
        this.$message?.success?.('提交成功')
      } catch (error) {
        console.error(error)
        this.$message?.error?.('提交失败')
      } finally {
        this.submitting = false
      }
    }
  }
}
```
