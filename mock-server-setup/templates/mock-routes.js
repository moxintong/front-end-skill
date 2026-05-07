module.exports = [
  {
    method: 'GET',
    path: '/nsrc/mock/policy/list',
    response() {
      return {
        code: '0',
        message: 'success',
        data: {
          content: [
            {
              id: 'mock-001',
              policyName: '南沙示例政策',
              status: 'ENABLE',
            },
          ],
          totalElements: 1,
        },
      }
    },
  },
  {
    method: 'POST',
    path: '/nsrc/mock/policy/save',
    response({ body }) {
      return {
        code: '0',
        message: '保存成功',
        data: {
          id: 'mock-001',
          ...body,
        },
      }
    },
  },
]

