const buildParams = ({ page = 1, pageSize = 10, ...rest } = {}) => ({
  page,
  pageSize,
  ...rest,
})

const normalizeList = (list = []) => list.filter(Boolean)

export { buildParams, normalizeList }
