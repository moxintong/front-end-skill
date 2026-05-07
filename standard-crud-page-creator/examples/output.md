# 输出示例

## 生成的文件结构

```
src/views/user-management/
├── index.vue          # 列表页（包含搜索、表格、分页）
├── add-edit.vue       # 新增/编辑表单模态框
├── detail.vue         # 详情页模态框
└── api.js             # API集成
```

## 功能特点

### 列表页
- 带有可折叠的高级搜索功能
- 搜索和重置按钮
- 靠右的操作按钮（新增、导出）
- 完整的表格展示
- 操作列（查看、编辑、删除）
- 完整的分页功能

### 表单交互
- 新增/编辑模态框（宽度800px）
- 表单验证
- 保存和取消功能

### 详情页
- 详情模态框（宽度800px）
- 显示记录的详细信息

### API集成
- 获取列表数据的GET接口
- 创建记录的POST接口
- 更新记录的PUT接口
- 删除记录的DELETE接口
- 导出数据的Export接口
- 获取详情的GET接口

### UI/UX
- 响应式设计
- 删除确认对话框
- 加载状态
- 错误处理
- 成功消息

## 技术实现

- **框架**: Vue 2
- **UI库**: Element UI
- **API结构**: RESTful endpoints
- **代码质量**: 符合项目编码标准

## 路由配置

在`src/router/index.js`中添加以下路由：

```javascript
// 用户管理
{
  path: 'user-management',
  name: 'UserManagement',
  component: () => import('@/views/user-management'),
  meta: {
    title: '用户管理'
  }
}
```