# 示例输入

实体名：UserProfile
页面标题：用户信息
提交请求函数：REQUEST_SAVE(payload) => Promise
详情请求函数：REQUEST_DETAIL(params) => Promise

字段：
- name：input，label=姓名，max=50，required=blur
- email：input，label=邮箱，type=email，required=blur
- birthday：date，label=生日，format=yyyy-MM-dd
- role：select，label=角色，options=[管理员, 普通用户]，required=change
- resumeFiles：upload，label=简历附件，多选

布局：
- 分区「基本信息」：两列布局
- 分区「附件」：每行一项

字段联动：
- 当 role=管理员 时，显示/必填 email；否则 email 可选

交互：
- mounted 通过 REQUEST_DETAIL 回显数据
- 提交前 validate 校验，通过后调用 REQUEST_SAVE，并携带上传文件清单（FILES_PAYLOAD）
