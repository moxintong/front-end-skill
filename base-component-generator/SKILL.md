---
name: base-component-generator
description: 生成符合团队规范的基础UI组件（Vue2+Element UI），含Props/Slots/API与示例。用户新建基础组件或补齐文档时调用。
---

# base-component-generator

面向 Vue 2 + Element UI 的基础组件生产技能。提供标准化模板、属性(props)与插槽规范、示例与 API 文档，当前内置卡片网格组件模板。

## 何时调用本技能

- 新建基础 UI 组件并需要统一 Props 定义、Slots 说明与文档
- 将页面内散落的 UI 区块沉淀为可复用组件
- 提到卡片网格展示、卡片列表等组件化需求

## 输出（Output）

创建并补齐以下内容：
1. 组件模板：`templates/card-grid.vue`
2. API 文档：`resources/api-reference.md`
3. 使用示例：`examples/usage.md`

## 组件清单

- CardGrid：卡片网格组件，支持列数、间距、空态、禁用态、点击事件与插槽自定义

## 约束与规范

1. Vue 2.6 + Element UI 2.x，遵循单引号、无分号、2 空格缩进
2. Props 必须包含类型与默认值，事件与插槽命名使用 kebab-case
3. 组件默认样式采用 CSS Grid，支持列数与间距配置
4. 空态提供默认文案与 `empty` 插槽
5. 严禁在组件源码内书写注释

## 引用资源

- API 文档：[resources/api-reference.md](resources/api-reference.md)
- 使用示例：[examples/usage.md](examples/usage.md)
- 组件模板：[templates/card-grid.vue](templates/card-grid.vue)

