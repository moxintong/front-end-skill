# {{组件名称}}

## 组件说明

{{组件描述}}

## 组件位置

组件位于项目中的路径：`{{组件路径}}`

## 引用方式

```javascript
import {{组件名称}} from '{{组件导入路径}}'
```

## 依赖关系

{{依赖关系}}

## Props

| 参数名 | 类型 | 默认值 | 说明 | 是否必填 |
|--------|------|--------|------|----------|
{{#each props}}
| {{参数名}} | {{类型}} | {{默认值}} | {{说明}} | {{是否必填}} |
{{/each}}

## Events

| 事件名 | 说明 | 回调参数 |
|--------|------|----------|
{{#each events}}
| {{事件名}} | {{说明}} | {{回调参数}} |
{{/each}}

## Methods

| 方法名 | 说明 | 参数 | 返回值 |
|--------|------|------|--------|
{{#each methods}}
| {{方法名}} | {{说明}} | {{参数}} | {{返回值}} |
{{/each}}

## Slots

| 插槽名 | 说明 | 默认内容 |
|--------|------|----------|
{{#each slots}}
| {{插槽名}} | {{说明}} | {{默认内容}} |
{{/each}}

## 基础使用

```vue
<template>
  <{{组件名称小写}}
    {{#each props}}
    :{{参数名}}="{{参数名}}"
    {{/each}}
    {{#each events}}
    @{{事件名}}="handle{{事件名首字母大写}}"
    {{/each}}
  />
</template>

<script>
import {{组件名称}} from '{{组件导入路径}}'

export default {
  components: {
    {{组件名称}}
  },
  data() {
    return {
      {{#each props}}
      {{参数名}}: {{默认值}},
      {{/each}}
    }
  },
  methods: {
    {{#each events}}
    handle{{事件名首字母大写}}({{回调参数}}) {
      console.log('{{事件名}}事件触发:', {{回调参数}})
    },
    {{/each}}
  }
}
</script>
```

## 高级使用

```vue
<template>
  <{{组件名称小写}}
    {{#each props}}
    :{{参数名}}="{{参数名}}"
    {{/each}}
    {{#each events}}
    @{{事件名}}="handle{{事件名首字母大写}}"
    {{/each}}
  >
    {{#each slots}}
    <template #{{插槽名}}>
      {{默认内容}}
    </template>
    {{/each}}
  </{{组件名称小写}}>
</template>

<script>
import {{组件名称}} from '{{组件导入路径}}'

export default {
  components: {
    {{组件名称}}
  },
  data() {
    return {
      {{#each props}}
      {{参数名}}: {{默认值}},
      {{/each}}
    }
  },
  methods: {
    {{#each events}}
    handle{{事件名首字母大写}}({{回调参数}}) {
      console.log('{{事件名}}事件触发:', {{回调参数}})
    },
    {{/each}}
  }
}
</script>

<style scoped>
/* 自定义样式 */
</style>
```

## 注意事项

{{注意事项}}

## 最佳实践

{{最佳实践}}