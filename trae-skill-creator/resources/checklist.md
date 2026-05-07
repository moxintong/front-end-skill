# Skill 创建/改造检查清单

## 目录结构

- [ ] `.trae/skills/<skill-name>/` 存在
- [ ] `SKILL.md` 存在（必须）
- [ ] `examples/` 存在且包含 `input.md`、`output.md`（建议）
- [ ] `templates/` 存在且至少包含一个可复用模板（建议）
- [ ] `resources/` 存在且包含 `checklist.md`（建议）

## SKILL.md（核心指令）

- [ ] frontmatter 含 `name` 且与目录名一致
- [ ] frontmatter 含 `description` 且同时表达“做什么 + 何时调用”
- [ ] `description` 尽量控制在 200 字符内
- [ ] `SKILL.md` 只写核心指令，不粘贴长代码/长示例
- [ ] `SKILL.md` 引用 `examples/`、`templates/`、`resources/` 的相对路径

## examples（输入/输出示例）

- [ ] 至少 1 组完整输入输出，覆盖最典型的使用场景
- [ ] 输出示例包含目标目录树与关键文件内容片段

## templates（可复用模板）

- [ ] 模板可复制即用，不依赖隐含上下文
- [ ] 模板中占位符统一使用 `<placeholder>` 形式

## resources（参考资料）

- [ ] 记录关键约束/约定/常见坑位，便于后续维护
