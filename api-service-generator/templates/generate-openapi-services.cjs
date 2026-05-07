#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

function toCamelCase(input) {
  return String(input || '')
    .replace(/[{}]/g, '')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((segment, index) => {
      const lower = segment.toLowerCase()
      if (index === 0) return lower
      return lower.charAt(0).toUpperCase() + lower.slice(1)
    })
    .join('')
}

function buildOperationName(method, apiPath, operation) {
  if (operation.operationId) return toCamelCase(operation.operationId)
  return toCamelCase(`${method}-${apiPath}`)
}

function buildMethodCode(method, apiPath, operation) {
  const functionName = buildOperationName(method, apiPath, operation)
  const methodLower = method.toLowerCase()
  const payloadArg = methodLower === 'get' ? 'params = {}' : 'data = {}'
  const payloadCode = methodLower === 'get' ? 'params' : "data: QS.stringify(data)"

  return `  ${functionName}(${payloadArg}) {\n    return Request({\n      url: '${apiPath}',\n      method: '${methodLower}',\n      ${payloadCode}\n    })\n  },`
}

function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true })
  }
}

function main() {
  const [specPath, outputDir] = process.argv.slice(2)
  const spec = JSON.parse(fs.readFileSync(specPath, 'utf8'))
  const grouped = {}

  Object.keys(spec.paths || {}).forEach((apiPath) => {
    const methodMap = spec.paths[apiPath] || {}
    Object.keys(methodMap).forEach((method) => {
      const operation = methodMap[method] || {}
      const tag = (operation.tags && operation.tags[0]) || 'default'
      if (!grouped[tag]) grouped[tag] = []
      grouped[tag].push(buildMethodCode(method, apiPath, operation))
    })
  })

  ensureDir(outputDir)

  Object.keys(grouped).forEach((tag) => {
    const fileName = `${toCamelCase(tag)}.js`
    const filePath = path.join(outputDir, fileName)
    const fileContent = `import Request from '@/submodules/public-utils/request'\nconst QS = require('qs')\n\nexport default {\n${grouped[tag].join('\n\n')}\n}\n`
    fs.writeFileSync(filePath, fileContent, 'utf8')
  })
}

main()

