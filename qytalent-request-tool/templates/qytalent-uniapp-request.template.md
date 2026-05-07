# qytalent-uniapp（uniapp）页面内请求模板

## GET 模板

```js
import apis from '/src/api'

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
        const data = await apis.dynamicGet('/xxx.do?action=list', params)
        this.list = Array.isArray(data?.content) ? data.content : []
      } catch (error) {
        console.error(error)
        this.list = []
        uni.showToast({ title: '获取失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    }
  }
}
```

## POST 模板

```js
import apis from '/src/api'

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
        const data = await apis.dynamicPost('/xxx.do?action=save', payload)
        uni.showToast({ title: '提交成功', icon: 'none' })
        return data
      } catch (error) {
        console.error(error)
        uni.showToast({ title: '提交失败', icon: 'none' })
        throw error
      } finally {
        this.submitting = false
      }
    }
  }
}
```
