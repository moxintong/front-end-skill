# CardGrid 组件 API 参考

## Props

| 名称 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | Array | `[]` | 渲染的数据源，每个元素代表一张卡片 |
| `columns` | Number | `3` | 每行展示的卡片数量 |
| `gap` | Number\|String | `16` | 卡片间距，支持数字或带单位的字符串 |
| `itemKey` | String\|Function | `'id'` | 列表项唯一标识字段或函数 `(item, index) => any` |
| `cardClass` | String\|Array\|Object | `''` | 卡片附加类名 |
| `cardStyle` | String\|Object\|Array | `''` | 卡片内联样式 |
| `disabledKey` | String | `''` | 当提供字段名且值为 `false` 时，卡片呈禁用态 |
| `titleField` | String | `'title'` | 默认标题字段名，用于默认插槽回退显示 |
| `descField` | String | `'desc'` | 默认描述字段名，用于默认插槽回退显示 |
| `emptyText` | String | `'暂无数据'` | 空数据时的默认文案 |

## Slots

- `header`：网格顶部区域
- `item`：卡片主体插槽（作用域：`{ item, index }`），用于覆盖卡片内容
- `item-extra`：卡片底部附加内容（作用域：`{ item, index }`）
- `empty`：空态插槽
- `footer`：网格底部区域

## Events

| 事件名 | 参数 | 说明 |
| --- | --- | --- |
| `item-click` | `(item, index)` | 点击卡片触发 |

## 样式

- 组件类名：
  - `.mc-card-grid`：容器
  - `.mc-card-grid__list`：网格容器（CSS Grid）
  - `.mc-card-grid__item`：卡片容器
  - `.mc-card-grid__title`：默认标题
  - `.mc-card-grid__desc`：默认描述
  - `.mc-card-grid__empty`：空态容器
  - `.mc-card-grid__empty-text`：空态文案
  - `.is-disabled`：禁用态样式

