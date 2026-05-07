import request from '@/api/index'

const api = {
  // 获取列表
  getItems: (params) => {
    return request({
      url: '/api/items',
      method: 'get',
      params
    })
  },
  // 新增
  addItem: (data) => {
    return request({
      url: '/api/items',
      method: 'post',
      data
    })
  },
  // 编辑
  editItem: (id, data) => {
    return request({
      url: `/api/items/${id}`,
      method: 'put',
      data
    })
  },
  // 删除
  deleteItem: (id) => {
    return request({
      url: `/api/items/${id}`,
      method: 'delete'
    })
  },
  // 导出
  exportItems: (params) => {
    return request({
      url: '/api/items/export',
      method: 'get',
      params,
      responseType: 'blob'
    })
  },
  // 获取详情
  getItemDetail: (id) => {
    return request({
      url: `/api/items/${id}`,
      method: 'get'
    })
  }
}

export default api
export const { getItems, addItem, editItem, deleteItem, exportItems, getItemDetail } = api