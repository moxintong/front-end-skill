# Element UI/Plus Dialog API 参考

在构建标准弹窗时，经常使用的属性和事件：

## 常用属性 (Props)

- `modelValue` / `v-model`: 是否显示 Dialog (必填)。
- `title`: Dialog 的标题。
- `width`: Dialog 的宽度，默认 50%。
- `fullscreen`: 是否为全屏 Dialog。
- `top`: Dialog CSS 中的 margin-top 值。
- `close-on-click-modal`: 是否可以通过点击 modal 关闭 Dialog (推荐设置为 false)。
- `close-on-press-escape`: 是否可以通过按下 ESC 关闭 Dialog。
- `before-close`: 关闭前的回调，会暂停 Dialog 的关闭。

## 常用事件 (Events)

- `open`: Dialog 打开的回调。
- `opened`: Dialog 打开动画结束时的回调。
- `close`: Dialog 关闭的回调。
- `closed`: Dialog 关闭动画结束时的回调。

## 插槽 (Slots)

- `default`: Dialog 的内容。
- `header`: Dialog 标题区的内容。
- `footer`: Dialog 按钮操作区的内容。