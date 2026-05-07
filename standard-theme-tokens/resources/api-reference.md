# Design Tokens API 参考

## 分类

- 颜色：`--theme-color`、`--danger-color`、`--success-color`、`--warning-color`
- 背景：`--bg-color-theme`、`--bg-color-label`、`--bg-color-base`
- 文本：`--text-color-1`、`--text-color-2`、`--text-color-3`、`--text-color-placeholder`、`--text-color-disabled`
- 间距：`--gap-base`、`--gap-l`
- 圆角：`--border-radius-s`、`--border-radius-m`、`--border-radius-base`、`--border-radius-xl`
- 边框与分割线：`--border-color`、`--separate-color-dark`、`--separate-color-light`
- 阴影：`--shadow-card`、`--shadow-popover`
- 排版字号：`--font-size-s`、`--font-size-m`、`--font-size-base`、`--font-size-l`、`--font-size-xl`
- 排版行高：`--font-line-height-s`、`--font-line-height-m`、`--font-line-height-base`、`--font-line-height-l`、`--font-line-height-xl`
- 字重：`--font-weight-regular`、`--font-weight-medium`、`--font-weight-bold`

## Mixin

- `@mixin typ($size)`：应用指定字号与行高，`$size` ∈ `s|m|base|l|xl`
- `@mixin fw($weight)`：应用字重，`$weight` ∈ `regular|medium|bold`
- `@mixin radius($r)`：应用圆角，`$r` ∈ `s|m|base|xl`
- `@mixin shadow($name)`：应用阴影，`$name` ∈ `card|popover`

## 工具类

- `.typ-s`、`.typ-m`、`.typ-base`、`.typ-l`、`.typ-xl`
- `.fw-regular`、`.fw-medium`、`.fw-bold`

## 使用建议

- 在入口样式文件引入 `templates/tokens.scss`
- 组件样式中优先使用 `var(--*)` 与 `@mixin` 控制风格
- 保持颜色与排版使用统一 Tokens，避免写死值

