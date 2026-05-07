import Request from '@/submodules/public-utils/request'
const QS = require('qs')

export default {
  getTalentList(params = {}) {
    return Request({
      url: '/talent/list',
      method: 'get',
      params,
    })
  },

  createTalent(data = {}) {
    return Request({
      url: '/talent/create',
      method: 'post',
      data: QS.stringify(data),
    })
  },
}

