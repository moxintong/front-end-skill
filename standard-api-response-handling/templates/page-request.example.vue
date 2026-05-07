<script>
import {
  unwrapApiResponse,
  withLoading,
  buildListData,
  buildTotal,
} from './response-handler.template'

export default {
  data() {
    return {
      loading: false,
      tableData: [],
      totalElements: 0,
      query: {
        page: 1,
        limit: 10,
      },
    }
  },
  computed: {
    getEmptyText() {
      if (this.loading) return '加载中'
      if (this.tableData.length === 0) return '暂无数据'
      return ''
    },
  },
  methods: {
    async fetchList() {
      await withLoading(
        this,
        'loading',
        async () => {
          const res = await this.$API.dynamicGet('/demo/list.do', {
            action: 'list',
            ...this.query,
          })

          const data = unwrapApiResponse(res, {
            defaultData: {},
            fallbackMessage: '查询失败',
          })

          this.tableData = buildListData(data)
          this.totalElements = buildTotal(data)
        },
        {
          fallbackMessage: '查询失败',
        },
      ).catch(() => {
        this.tableData = []
        this.totalElements = 0
      })
    },
  },
}
</script>

