#!/usr/bin/env node

const http = require('http')
const url = require('url')
const routes = require('./mock-routes')

const port = Number(process.env.MOCK_PORT || 10900)

function sendJson(res, payload, statusCode = 200) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  })
  res.end(JSON.stringify(payload))
}

function matchRoute(method, pathname) {
  return routes.find((route) => {
    const methodMatched = route.method.toUpperCase() === method.toUpperCase()
    const pathMatched =
      typeof route.path === 'string' ? route.path === pathname : route.path.test(pathname)

    return methodMatched && pathMatched
  })
}

http
  .createServer((req, res) => {
    if (req.method === 'OPTIONS') {
      sendJson(res, { code: '0', message: 'OK', data: null })
      return
    }

    const { pathname, query } = url.parse(req.url, true)
    const route = matchRoute(req.method, pathname)

    if (!route) {
      sendJson(res, { code: '404', message: `未匹配到 Mock 路由: ${req.method} ${pathname}`, data: null }, 404)
      return
    }

    let rawBody = ''
    req.on('data', (chunk) => {
      rawBody += chunk
    })

    req.on('end', () => {
      let body = rawBody
      try {
        body = rawBody ? JSON.parse(rawBody) : {}
      } catch (error) {
        body = rawBody
      }

      const payload =
        typeof route.response === 'function'
          ? route.response({ req, query, body, pathname })
          : route.response

      sendJson(res, payload)
    })
  })
  .listen(port, () => {
    console.log(`Mock server is running at http://localhost:${port}`)
  })

