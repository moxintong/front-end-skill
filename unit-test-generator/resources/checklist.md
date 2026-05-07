# 单元测试生成检查清单

## 文件结构
- [ ] 测试文件放在 `__tests__/` 目录下
- [ ] 文件命名为 `<ComponentName>.spec.js` 或 `<ComponentName>.spec.ts`
- [ ] 测试文件顶部注明对应的组件名

## 导入规范
- [ ] 正确导入组件
- [ ] 导入 `shallowMount` 或 `mount`
- [ ] 导入必要的 Jest 工具

## 测试覆盖
### 渲染测试
- [ ] 组件是否能成功挂载
- [ ] 是否包含关键 DOM 元素

### Props 测试
- [ ] 验证 Props 是否正确传递
- [ ] 验证 Props 更新是否正常

### Data 测试
- [ ] 验证初始数据状态

### Methods 测试
- [ ] 模拟用户交互或方法调用
- [ ] 验证逻辑和副作用

### Events 测试
- [ ] 验证组件是否正确 $emit 事件
- [ ] 验证事件参数是否正确

### Computed 测试
- [ ] 验证计算属性初始值
- [ ] 验证计算属性随依赖变化

### Slots 测试
- [ ] 如果组件包含 slot，提供插槽测试示例

## 代码风格
- [ ] 使用 `describe` 和 `it/test` 块组织测试
- [ ] 在 `beforeEach` 中处理通用的挂载逻辑
- [ ] 断言清晰，使用 `expect`
- [ ] 添加必要的中文注释解释测试意图
- [ ] 使用 `afterEach` 清理 wrapper

## Mock 处理
- [ ] 如果组件依赖 Vuex，提供 Vuex Store Mock
- [ ] 如果组件依赖 Vue Router，提供 Router Mock
- [ ] 如果组件依赖外部 API，提供 Mock 示例
- [ ] 可选：使用 jest-mock-extended 工具生成数据结构

## 运行说明
- [ ] 提供测试运行命令
- [ ] 说明如何单独运行该组件的测试
