# 列表与树组件 API 参考

构建复杂列表时常用的 Element Plus 组件 API 参考。

## el-tree (左侧树)
- `data`: 展示数据
- `props`: 配置选项 (label, children 等)
- `node-key`: 每个树节点用来作为唯一标识的属性
- `default-expand-all`: 是否默认展开所有节点
- `@node-click`: 节点被点击时的回调

## el-table (右侧表格)
- `data`: 显示的数据
- `stripe`: 是否为斑马纹 table
- `border`: 是否带有纵向边框
- `v-loading`: 数据加载状态

## el-pagination (底部纯页)
- `total`: 总条目数
- `current-page`: 当前页数
- `page-size`: 每页显示条目个数
- `layout`: 组件布局
- `@current-change`: currentPage 改变时会触发
- `@size-change`: pageSize 改变时会触发