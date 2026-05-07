# 图标使用示例

## SVG Sprite

```vue
<template>
  <div>
    <svg-icon icon-class="user-add" />
    <svg-icon icon-class="file-download-line" />
  </div>
</template>

<script>
import SvgIcon from '../templates/svg-icon.vue'
export default {
  components: { SvgIcon }
}
</script>
```

## IconFont

```html
<i class="iconfont icon-user-add" style="font-size: 20px; color: #2783f4;"></i>
<i class="iconfont icon-file-download" style="font-size: 24px;"></i>
```

