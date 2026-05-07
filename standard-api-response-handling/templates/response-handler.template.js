function resolveResponseMessage(res = {}, fallbackMessage = '操作失败') {
  const message = typeof res.message === 'string' ? res.message.trim() : ''
  return message || fallbackMessage
}

function isSuccessResponse(res = {}, { successCode = '0', allowSuccessFlag = true } = {}) {
  const codeMatched = String(res.code ?? '') === String(successCode)
  const successFlagMatched = allowSuccessFlag && res.success === true
  return codeMatched || successFlagMatched
}

export function unwrapApiResponse(res = {}, options = {}) {
  const {
    defaultData = null,
    fallbackMessage = '操作失败',
    successCode = '0',
    allowSuccessFlag = true,
  } = options

  if (!isSuccessResponse(res, { successCode, allowSuccessFlag })) {
    throw new Error(resolveResponseMessage(res, fallbackMessage))
  }

  return res.data === undefined ? defaultData : res.data
}

export async function withLoading(vm, loadingKey, task, options = {}) {
  const {
    showErrorMessage = true,
    fallbackMessage = '操作失败',
  } = options

  vm[loadingKey] = true

  try {
    return await task()
  } catch (error) {
    console.error(error)
    if (showErrorMessage && vm.$message) {
      vm.$message.error(error.message || fallbackMessage)
    }
    throw error
  } finally {
    vm[loadingKey] = false
  }
}

export function buildListData(data) {
  if (Array.isArray(data?.content)) return data.content
  if (Array.isArray(data?.list)) return data.list
  if (Array.isArray(data)) return data
  return []
}

export function buildTotal(data) {
  if (typeof data?.totalElements !== 'undefined') return Number(data.totalElements || 0)
  if (typeof data?.total !== 'undefined') return Number(data.total || 0)
  if (Array.isArray(data?.list)) return data.list.length
  if (Array.isArray(data)) return data.length
  return 0
}

