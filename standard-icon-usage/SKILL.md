---
name: standard-icon-usage
description: 统一图标引入与使用规范（SVG Sprite/IconFont）。当需要规范图标命名、尺寸与引用方式时调用。
---

# standard-icon-usage

在项目中统一图标的引入方式与使用规范，覆盖 SVG Sprite 与 IconFont 两种模式，约束图标命名、尺寸与对齐方式，并提供示例用法。

## 何时调用本技能

- 新增或接入一批图标资源，需要统一命名与尺寸
- 页面或组件需要引入 SVG Sprite 或 IconFont
- 需要将历史图标用法改造为统一的组件/类名方式

## 输出（Output）

创建并补齐以下内容：
1. 规范说明：`resources/api-reference.md`
2. 使用示例：`examples/usage.md`
3. 可选模板：`templates/svg-icon.vue`（用于缺失统一组件时）

## 统一规范（关键）

1. 命名
   - 使用 kebab-case，如 `user-add`、`file-download`
   - 形态后缀：建议 `-line`（线性）或 `-solid`（实心）
   - 语义优先，避免平台/页面耦合名称
2. 尺寸
   - 标准尺寸：16、20、24（优先 20 或 24）
   - SVG 统一 `viewBox="0 0 24 24"`；IconFont 以 `font-size` 控制
3. 颜色
   - 默认使用 `currentColor`，随容器文本色变化
   - 需要指定颜色时在容器上设置 `color`
4. 对齐
   - 与文本同行展示时使用 `line-height` 或 `vertical-align: middle`
   - 独立图标容器使用统一宽高与居中方案

## 引用资源

- 规范说明：[resources/api-reference.md](resources/api-reference.md)
- 使用示例：[examples/usage.md](examples/usage.md)
- 组件模板：[templates/svg-icon.vue](templates/svg-icon.vue)

