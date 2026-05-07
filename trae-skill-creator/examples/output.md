# 输出示例

## 示例 1：新 skill 目录结构（示例）

```plaintext
.trae/skills/qytalent-xxx-helper/
  SKILL.md
  examples/
    input.md
    output.md
  templates/
    request.template.md
  resources/
    checklist.md
    style-guide.md
```

## 示例 2：SKILL.md 的最小内容（示例）

```markdown
---
name: "qytalent-xxx-helper"
description: "做 X 并规范 Y。当用户要新增 Z 模块时调用。"
---

# <标题>

## 何时调用本技能

## 输入（必须提供）

## 输出（生成的文件/目录）

## 强制规则

## 参考材料

- examples/input.md
- examples/output.md
- templates/request.template.md
- resources/checklist.md
```
