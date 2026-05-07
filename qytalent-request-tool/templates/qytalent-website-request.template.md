# qytalent-website（网站端）页面内请求模板

网站端没有内置 `dynamicGet/dynamicPost`，在页面内用现有 `Request` 组合后再使用。

## 组合 dynamicGet/dynamicPost

```js
import Request from '@/submodules/public-utils/request'
const QS = require('qs')

const dynamicGet = (url, params) => {
  return Request({ url, method: 'get', params })
}

const dynamicPost = (url, data) => {
  return Request({ url, method: 'post', data: QS.stringify(data) })
}
```

## GET 模板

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
        const res = await dynamicGet('/xxx.do?action=list', params)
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

## POST 模板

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
        const res = await dynamicPost('/xxx.do?action=save', payload)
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
