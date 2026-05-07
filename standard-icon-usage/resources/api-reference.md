# 图标使用规范（SVG Sprite / IconFont）

## 命名规则

- 使用 kebab-case：`user-add`、`file-download`、`close-line`
- 建议形态后缀：`-line`（线性）、`-solid`（实心）
- 保持语义清晰，避免页面或平台耦合名称

## 尺寸与颜色

- 标准尺寸：16、20、24；优先使用 20 或 24
- SVG 建议统一 `viewBox="0 0 24 24"`
- 默认颜色为 `currentColor`，在容器设置 `color` 控制图标色

## SVG Sprite 引入

- 将图标文件放入项目 `icons/svg/` 目录并注册
- 组件使用：`<svg-icon icon-class="user-add" />`
- 在容器控制大小：`width/height` 或通过统一类名控制

## IconFont 引入

- 引入 `iconfont.css` 样式文件
- 使用：`<i class="iconfont icon-user-add"></i>`
- 用 `font-size` 控制大小，用容器 `color` 控制颜色

## 对齐与可访问性

- 行内图标：`vertical-align: middle` 或与文本一致的 `line-height`
- 独立图标容器：使用统一宽高与居中方案
- 非装饰性图标可添加 `role="img"` 与 `aria-label`

