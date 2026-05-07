# 单元测试代码风格指南

## 测试组织原则

### 1. Describe 块组织
```javascript
describe('组件名.vue', () => {
  describe('渲染测试', () => { ... })
  describe('Props 测试', () => { ... })
  describe('Data 测试', () => { ... })
  // 按功能模块分组
})
```

### 2. It 块命名规范
- 使用中文描述测试意图
- 格式：`"[行为] [结果]"`
- 示例：
  - `"组件能够正常挂载"`
  - `"title prop 能够正确传递和显示"`

## 测试文件结构

### 基本结构
```javascript
// 1. 导入语句
import { shallowMount } from '@vue/test-utils'
import MyComponent from '@/components/MyComponent.vue'

describe('MyComponent.vue', () => {
  // 2. 共享变量声明
  let wrapper
  
  // 3. 模拟数据定义
  const mockData = { ... }

  // 4. 生命周期钩子
  beforeEach(() => { ... })
  afterEach(() => { ... })

  // 5. 测试用例
  describe('渲染测试', () => { ... })
  describe('Props 测试', () => { ... })
  // ...
})
```

## 最佳实践

### 1. 优先使用 shallowMount
```javascript
// 推荐：使用 shallowMount 避免子组件干扰
wrapper = shallowMount(MyComponent)

// 仅在必要时使用 mount
wrapper = mount(MyComponent, { stubs: ['ChildComponent'] })
```

### 2. 清理资源
```javascript
afterEach(() => {
  wrapper.destroy()
})
```

### 3. 测试独立
每个测试用例应该能够独立运行，不依赖其他测试。

### 4. 清晰的断言
```javascript
// 推荐
expect(wrapper.exists()).toBe(true)
expect(wrapper.find('.title').text()).toBe('标题')

// 避免模糊的断言
expect(wrapper).toBeTruthy()
```

### 5. 异步测试处理
```javascript
// 使用 async/await
it('异步操作测试', async () => {
  await wrapper.vm.someAsyncMethod()
  await wrapper.vm.$nextTick()
  expect(wrapper.text()).toContain('结果')
})
```

## Mock 策略

### 1. Props 模拟
```javascript
wrapper = shallowMount(MyComponent, {
  propsData: {
    title: '测试标题',
    user: { id: 1, name: '张三' }
  }
})
```

### 2. 事件验证
```javascript
// 验证事件是否被触发
wrapper.vm.handleClick()
expect(wrapper.emitted('click')).toBeTruthy()
expect(wrapper.emitted('click')[0][0]).toEqual(expectedData)
```

### 3. 插槽测试
```javascript
wrapper = shallowMount(MyComponent, {
  slots: {
    default: '<div class="test-content">测试内容</div>',
    header: '<h1>自定义标题</h1>'
  }
})
```

## 注释规范

### 1. 测试文件顶部
```javascript
// MyComponent 组件测试文件
// 测试范围：渲染、Props、Methods、Events
```

### 2. 测试用例内
```javascript
it('点击按钮时触发 edit 事件', async () => {
  // 1. 准备阶段：设置测试数据
  const mockUser = { id: 1, name: '张三' }
  
  // 2. 执行阶段：触发操作
  await wrapper.find('.edit-btn').trigger('click')
  
  // 3. 断言阶段：验证结果
  expect(wrapper.emitted('edit')).toBeTruthy()
})
```
