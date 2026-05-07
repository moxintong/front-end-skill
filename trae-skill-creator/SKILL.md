---
name: "trae-skill-creator"
description: "约束创建 Trae skill 的流程与目录结构（SKILL.md + examples/templates/resources）。当你要新增/改造任何 skill 时调用，确保按官方标准落盘。"
---

# Trae Skill 标准结构守卫

## 何时调用本技能

- 你要新增一个 skill（无论业务领域）
- 你要重构/补齐一个已有 skill 的目录结构与内容组织
- 你发现某个 skill 把示例、模板、参考资料混在 SKILL.md 里导致不清晰

## 目标（必须达成）

把 skill 组织成官方标准结构，确保内容清晰、可复用、可维护：

```plaintext
skill-name/
  SKILL.md
  examples/
    input.md
    output.md
  templates/
    component.tsx
  resources/
    style-guide.md
```

说明：

- `SKILL.md` 是必须文件，负责“核心指令”，不要堆大量代码示例
- `examples/` 放输入/输出对照示例，越贴近真实越好
- `templates/` 放可复用模板（代码/文档/片段），避免复制粘贴出错
- `resources/` 放规范、约定、参考材料与清单

## 强制规则（不可变）

- skill 必须落在仓库根目录：`.trae/skills/<skill-name>/`
- 必须存在：`.trae/skills/<skill-name>/SKILL.md`
- `SKILL.md` 必须包含 frontmatter：
  - `name`：与目录名一致
  - `description`：必须同时包含“做什么 + 何时调用”，尽量控制在 200 字符内
- 禁止把“长代码模板/长输入输出示例”直接堆在 `SKILL.md`，应拆到 `templates/` 或 `examples/`

## SKILL.md 内容组织要求

`SKILL.md` 只写“智能体核心指令”，建议最少包含：

- 何时调用本技能（触发条件）
- 输入（用户必须提供的信息）
- 输出（生成/变更的文件与目录）
- 强制规则（必须遵守的约束）
- 引用的示例/模板/参考资料位置（文件相对路径）

## 落地步骤（执行时按顺序）

1. 确定 `skill-name`（小写+短横线），并与 frontmatter 的 `name` 对齐
2. 创建标准目录：`examples/`、`templates/`、`resources/`（不需要就不建，但建议优先建）
3. 编写 `SKILL.md`：只保留核心指令，引用外部文件，不重复粘贴
4. 编写 `examples/input.md` 与 `examples/output.md`：至少 1 组完整示例
5. 编写 `templates/`：放最常用的可复用模板（可以是代码片段或完整文件）
6. 编写 `resources/`：放检查清单与约定说明
7. 自检：目录结构完整、frontmatter 正确、引用路径可点开

## 输出文件参考

- 输入/输出示例：`examples/input.md`、`examples/output.md`
- 模板：`templates/SKILL.md.template.md`
- 检查清单：`resources/checklist.md`
