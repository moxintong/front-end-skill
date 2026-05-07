# Vue 2 测试依赖安装指南

## 必需依赖

### Vue 2 + Jest 测试环境

```bash
# 核心测试依赖
npm install --save-dev --legacy-peer-deps \
  jest@^27.5.1 \
  babel-jest@^27.5.1 \
  @vue/test-utils@^1.3.0 \
  @vue/vue2-jest@^27.0.0 \
  jsdom@^16.7.0 \
  jest-environment-jsdom@^27.5.1 \
  identity-obj-proxy@^3.0.0
```

### Vue CLI 集成（推荐）

如果项目使用 Vue CLI，推荐使用官方插件：

```bash
npm install --save-dev --legacy-peer-deps @vue/cli-plugin-unit-jest
```

## 配置文件

### 1. jest.config.js

```javascript
module.exports = {
  preset: '@vue/cli-plugin-unit-jest',
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy'
  },
  setupFiles: ['<rootDir>/src/setupTests.js'],
  testPathIgnorePatterns: ['/node_modules/']
}
```

### 2. src/setupTests.js

```javascript
// 模拟全局变量
global.window = {
  location: {
    origin: 'http://localhost:8080',
    href: 'http://localhost:8080'
  }
}

global.navigator = {
  userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
}
```

### 3. package.json scripts

```json
{
  "scripts": {
    "test:unit": "vue-cli-service test:unit"
  }
}
```

## 版本兼容性说明

### Vue 2 推荐版本组合

| 依赖 | 推荐版本 | 说明 |
|------|----------|------|
| jest | ^27.5.1 | Vue 2 最兼容的 Jest 版本 |
| babel-jest | ^27.5.1 | 与 Jest 27 匹配 |
| @vue/test-utils | ^1.3.0 | Vue 2 专用 |
| @vue/vue2-jest | ^27.0.0 | Vue 2 + Jest 27 |
| jsdom | ^16.7.0 | 与 Jest 27 兼容 |
| jest-environment-jsdom | ^27.5.1 | 与 Jest 27 匹配 |

### 常见问题

#### 问题 1: "window is not defined"

**解决方案：** 创建 `src/setupTests.js` 模拟 window 对象

#### 问题 2: "Cannot find module '@vue/vue2-jest'"

**解决方案：** 安装 `@vue/vue2-jest@^27.0.0`

#### 问题 3: CSS 文件解析错误

**解决方案：** 在 `jest.config.js` 中配置 `identity-obj-proxy`

#### 问题 4: 版本兼容性错误

**解决方案：** 使用 `--legacy-peer-deps` 标志安装依赖

## 最佳实践

1. **使用 Vue CLI 插件**：如果项目基于 Vue CLI，优先使用 `@vue/cli-plugin-unit-jest`
2. **统一版本**：确保所有 Jest 相关依赖版本一致（都是 27.x）
3. **模拟外部依赖**：在测试中模拟 API 调用、路由等外部依赖
4. **保持测试简洁**：每个测试只验证一个功能点
5. **定期更新依赖**：在兼容性允许的情况下，及时更新测试依赖
