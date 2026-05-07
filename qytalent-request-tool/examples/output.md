# 输出示例

## 示例 1：qytalent（管理端）页面内标准写法

```js
export default {
  data() {
    return {
      loading: false,
      auditLogs: []
    }
  },
  methods: {
    async fetchAuditLogs(params) {
      this.loading = true
      try {
        const res = await this.$API.dynamicGet('/auditProcessLog.do?action=list', params)
        if (!res || String(res.code) !== '0') {
          throw new Error(res?.message || res?.msg || '请求失败')
        }
        this.auditLogs = Array.isArray(res.data) ? res.data : []
      } catch (error) {
        console.error(error)
        this.auditLogs = []
        this.$message?.error?.('获取失败')
      } finally {
        this.loading = false
      }
    }
  }
}
```

## 示例 2：qytalent-website（网站端）页面内标准写法

```js
import Request from '@/submodules/public-utils/request'
const QS = require('qs')

const dynamicGet = (url, params) => {
  return Request({ url, method: 'get', params })
}

const dynamicPost = (url, data) => {
  return Request({ url, method: 'post', data: QS.stringify(data) })
}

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
        const res = await dynamicPost('/talentCollectionInfo.do?action=list', params)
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

## 示例 3：qytalent-uniapp（uniapp）页面内标准写法

```js
import apis from '/src/api'

export default {
  data() {
    return {
      loading: false,
      companyList: []
    }
  },
  methods: {
    async fetchCompanies(params) {
      this.loading = true
      try {
        const data = await apis.dynamicGet('/enterpriseInfo.do?action=list', params)
        this.companyList = Array.isArray(data?.content) ? data.content : []
      } catch (error) {
        console.error(error)
        this.companyList = []
        uni.showToast({ title: '获取失败', icon: 'none' })
      } finally {
        this.loading = false
      }
    }
  }
}
```
