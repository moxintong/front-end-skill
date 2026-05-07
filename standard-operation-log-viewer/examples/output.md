# 输出示例

## 生成的文件

```
.trae/skills/standard-operation-log-viewer/
└── gitlab-commits.md   # GitLab 提交记录筛选结果
```

## gitlab-commits.md

```markdown
# GitLab 提交记录筛选结果

## 筛选条件
- 时间范围：2024-01-01 至 2024-01-31
- 操作人：张三
- 模块：src/views
- 关键词：修复

## 提交记录

### 提交 ID: a1b2c3d4
- 作者：张三 <zhangsan@example.com>
- 日期：2024-01-15 10:30:45
- 消息：修复用户登录页面的表单验证问题
- 变更文件：src/views/login.vue
- 变更统计：5+ / 3-

### 提交 ID: e5f6g7h8
- 作者：张三 <zhangsan@example.com>
- 日期：2024-01-20 14:20:15
- 消息：修复仪表盘页面的数据加载问题
- 变更文件：src/views/dashboard.vue, src/views/components/chart.vue
- 变更统计：12+ / 8-

### 提交 ID: i9j0k1l2
- 作者：张三 <zhangsan@example.com>
- 日期：2024-01-28 09:15:30
- 消息：修复用户列表页面的分页问题
- 变更文件：src/views/user/list.vue
- 变更统计：8+ / 5-

## 统计信息
- 总提交数：3
- 总变更文件数：4
- 总添加行数：25
- 总删除行数：16
```
