# 输入示例

## 示例 1：创建一个新 skill（业务型）

请为本仓库创建一个新 skill：

- skill-name：qytalent-xxx-helper
- 用途：在 qytalent 管理端新增一个业务模块时，统一代码结构与请求写法
- 必须按官方标准结构组织：`SKILL.md + examples + templates + resources`
- `SKILL.md` 只写核心指令，不要把长代码示例贴进去
- 至少提供 1 组完整的 `examples/input.md` 与 `examples/output.md`
- 提供可复制的模板文件放在 `templates/`
- 提供检查清单放在 `resources/`

## 示例 2：重构一个已有 skill（结构混乱）

请把已有 skill `xxx` 重构成官方标准结构：

- 将 `SKILL.md` 中的长代码示例移到 `templates/`
- 将 `SKILL.md` 中的“输入/输出样例”移到 `examples/`
- 在 `resources/` 增加 checklist，确保未来新增内容不再堆回 `SKILL.md`
