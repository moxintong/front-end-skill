输出目录：

```text
policy-demo/
  audit/detail/index.vue
src/
  directives/v-permission.js
  utils/permission-utils.js
  components/no-permission.vue
```

输出要点：
- 页面权限优先根据门户菜单判断
- 按钮权限统一走 `v-permission`
- 无权限页面统一展示 `NoPermission`
- 支持隐藏与禁用两种按钮降级方式

