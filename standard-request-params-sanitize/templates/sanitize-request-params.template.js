function normalizeString(value, emptyStringMode) {
  if (typeof value !== 'string') return value

  const trimmed = value.trim()
  if (trimmed !== '') return trimmed

  if (emptyStringMode === 'null') return null
  if (emptyStringMode === 'remove') return undefined
  return ''
}

function normalizeNumber(value) {
  if (value === null || value === undefined || value === '') return null
  const num = Number(value)
  return Number.isNaN(num) ? null : num
}

function normalizeBoolean(value) {
  if (value === true || value === false) return value
  if (value === 'true' || value === '1' || value === 1) return true
  if (value === 'false' || value === '0' || value === 0) return false
  return null
}

export function sanitizeRequestParams(source = {}, options = {}) {
  const {
    emptyStringMode = 'null',
    removeNull = false,
    removeEmptyArray = true,
    arrayJoinFields = [],
    numberFields = [],
    booleanFields = [],
    customTransformers = {},
  } = options

  const params = { ...source }

  Object.keys(params).forEach((key) => {
    let value = params[key]

    if (typeof value === 'string') {
      value = normalizeString(value, emptyStringMode)
    }

    if (numberFields.includes(key)) {
      value = normalizeNumber(value)
    }

    if (booleanFields.includes(key)) {
      value = normalizeBoolean(value)
    }

    if (typeof customTransformers[key] === 'function') {
      value = customTransformers[key](value, params)
    }

    if (arrayJoinFields.includes(key) && Array.isArray(value)) {
      value = value
        .map((item) => (item === null || item === undefined ? '' : String(item).trim()))
        .filter(Boolean)
        .join(',')
    }

    const isEmptyArray = Array.isArray(value) && value.length === 0
    const shouldDrop =
      value === undefined ||
      (removeNull && value === null) ||
      (removeEmptyArray && isEmptyArray)

    if (shouldDrop) {
      delete params[key]
      return
    }

    params[key] = value
  })

  return params
}

