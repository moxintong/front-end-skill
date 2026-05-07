---
name: "standard-operation-log-viewer"
description: "针对 GitLab 提交日志，支持按时间、操作人、模块筛选并输出结果。当用户需要筛选和查看 GitLab 提交记录时调用。"
---

# 标准 GitLab 操作日志查看器

## 功能检查

- 分析 GitLab 提交记录
- 支持按时间、操作人、模块筛选
- 输出筛选后的提交记录
- 生成标准的筛选结果

该技能用于分析 GitLab 仓库的提交记录，根据用户指定的筛选条件进行过滤，并输出符合条件的提交记录。

## 使用场景

- 当用户需要筛选 GitLab 提交记录时
- 当用户想要查看特定时间范围的提交时
- 当用户需要按操作人或模块筛选提交记录时

## 工作流程

1. **检查 Git 仓库**：检查当前目录是否为 Git 仓库，确认仓库状态
2. **询问筛选条件**：询问用户需要的筛选条件（时间范围、操作人、模块）
3. **分析提交记录**：使用 Git 命令分析提交记录，应用筛选条件
4. **生成筛选结果**：根据筛选条件生成符合要求的提交记录列表
5. **输出结果**：在技能目录下生成名为`gitlab-commits.md`的文件，写入筛选结果

## 支持的筛选条件

1. **时间范围**：按提交时间筛选
2. **操作人**：按提交作者筛选
3. **模块/目录**：按变更文件所在目录筛选
4. **关键词**：按提交消息关键词筛选

## 输出格式

生成的筛选结果遵循以下格式：

```
# GitLab 提交记录筛选结果

## 筛选条件
- 时间范围：YYYY-MM-DD 至 YYYY-MM-DD
- 操作人：username
- 模块：module
- 关键词：keyword

## 提交记录

### 提交 ID: <short_id>
- 作者：<author_name> <author_email>
- 日期：<created_at>
- 消息：<message>
- 变更文件：<changed_files>
- 变更统计：<additions>+ / <deletions>-

### 提交 ID: <short_id>
- 作者：<author_name> <author_email>
- 日期：<created_at>
- 消息：<message>
- 变更文件：<changed_files>
- 变更统计：<additions>+ / <deletions>-

...
```

## 参考材料

- examples/input.md
- examples/output.md
- resources/checklist.md
