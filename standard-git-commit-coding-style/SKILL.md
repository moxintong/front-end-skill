---
name: standard-git-commit-coding-style
description: 分析 git 变更内容并生成对应 commit。当用户需要提交代码变更时调用。
---

# Standard Git Commit Coding Style

## 功能检查

- 只提交暂存区代码，不自动添加工作区代码
- 检查暂存区是否有代码变更，无变更则告知用户并中断后续流程
- 如果暂存区代码超过20个文件变更，则告知用户并中断后续流程

该技能用于分析 git 仓库中暂存区的变更内容，并生成符合规范的中文 commit 信息。

## 使用场景

- 当用户需要提交已暂存的代码变更时
- 当用户想要自动生成符合规范的中文 commit 信息时
- 当用户需要规范化 commit 消息格式时

## 工作流程

1. **检查暂存区**：检查当前 git 仓库的暂存区状态，确认是否有代码变更，若无变更则告知用户并中断后续流程
2. **询问任务ID**：询问用户是否需要添加任务ID，如需要则让用户提供
3. **分析变更**：使用 `git --no-pager diff --staged` 命令分析暂存区中的变更内容，分类为新增、修改、删除等类型
4. **生成 commit 信息**：根据变更内容和任务ID（请主动向用户提问索要任务ID，若提供的任务ID为空，则不添加任务ID）生成符合规范的中文 commit 消息
5. **输出 commit 信息**：在技能目录下生成名为`commit-message.md`的文件。若文件已存在，先清空其内容，再将生成的commit消息写入该文件，最后等待用户确认
5. **询问调整**：询问用户是否可以继续提交生成的 commit 消息，如用户确认则继续提交 `commit-message.md` 文件中的 commit 消息，否则中断流程
6. **执行提交**：使用生成的 commit 信息执行 git commit 操作

## 支持的变更类型

1. **新增文件**：识别暂存区中的新增文件
2. **修改文件**：分析暂存区中文件的修改内容，提取关键变更
3. **删除文件**：识别暂存区中的删除文件
4. **重命名文件**：识别暂存区中的文件重命名操作

## 中断条件

- 如果暂存区无代码变更，则告知用户并中断后续流程
- 如果暂存区代码超过20个文件变更，则告知用户并中断后续流程

## Commit 消息规范

生成的 commit 消息遵循以下格式（使用中文）：
```
<type>(<scope>): <subject>

<body>

<footer>
```

## Commit 消息调整

其中，如果用户提供了任务ID，会在 footer 部分添加任务ID信息。

## Commit 提交规范

- 去除 `commit-message.md` 文件中即将提交commit消息的空行及引号，避免转义问题
- 请使用 `git commit -F commit-message.md` 命令提交 `commit-message.md` 文件中的 commit 消息

## 参考材料

- examples/input.md
- examples/output.md
- resources/checklist.md
- resources/style-guide.md
