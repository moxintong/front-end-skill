# 输入示例

## 用户请求

"我需要创建一个用户管理的CRUD模块，具体要求如下：

- 带有搜索功能的列表页
- 显示用户数据的表格（id, name, email, status）
- 新增/编辑模态框
- 详情页模态框
- 删除确认
- 分页功能
- 导出功能""

## 预期参数

- **Module Name**: user-management
- **Table Columns**: id, name, email, status
- **Search Fields**: name, email, status
- **API Endpoints**:
  - List: GET /api/users
  - Add: POST /api/users
  - Edit: PUT /api/users/{id}
  - Delete: DELETE /api/users/{id}
  - Export: GET /api/users/export
  - Detail: GET /api/users/{id}
