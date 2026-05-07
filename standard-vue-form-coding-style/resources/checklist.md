# 标准表单检查清单

- 结构
  - 使用 <el-form> 包裹，容器类名保持通用（如 form-container）
  - 分区使用 <el-divider> 或标题元素
  - 顶部按钮区使用通用容器（如 form-actions）
- 校验
  - rules 与 prop 一一对应，trigger 与控件类型匹配
  - :validate-on-rule-change="false"
  - 列表项校验使用 data.${index}.field 形式
- 联动
  - 联动逻辑集中在 methods，按需最小 watcher
  - 选择项更新时同步写入 id 与 name 等展示值
- 上传
  - 使用 <el-upload> 或自定义上传
  - 统一整理文件清单并以可配置键名（如 FILES_PAYLOAD）提交
- 表格
  - 表头自定义使用 Element UI 标准能力（如 scoped slots/render-header）
  - 行内编辑使用 <el-form-item> 包裹并绑定 rules
- 交互
  - 保存前调用 this.$refs.form.validate
  - 成功后使用 this.$message 或自定义通知；根据项目需要触发事件/路由
- 命名
  - 组件名 PascalCase，文件名 kebab-case
  - data 字段与接口字段保持一致

## 样式与排版
- 操作按钮位于底部右侧（.form-actions）
- 表单项上下间距 20px，错误提示不遮挡后续内容
- 常见控件宽度 100%（输入框、选择器、文本域、日期）
- 错误提示定位静态，增加 4px 顶部间距
