# Design Tokens 使用示例

## 引入Tokens

```scss
@use '../templates/tokens.scss';
```

## 在组件中使用CSS Variables

```scss
.card {
  background: var(--bg-color-base);
  color: var(--text-color-1);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-card);
}
```

## 使用排版Mixin

```scss
.title {
  @include tokens.typ(xl);
  @include tokens.fw(bold);
}
.desc {
  @include tokens.typ(m);
  @include tokens.fw(regular);
}
```

## 使用工具类

```html
<h2 class="typ-xl fw-bold">标题</h2>
<p class="typ-m fw-regular">段落</p>
```

