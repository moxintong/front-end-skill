输出目录：

```text
project-list/
  index.vue
src/components/
  StateContainer.vue
  PageError.vue
```

输出要点：
- 页面统一使用四态：loading、error、empty、normal
- loading 使用骨架屏，empty 使用空状态文案
- 错误态提供“重新加载”按钮
- 页面级错误与区块级错误分离

