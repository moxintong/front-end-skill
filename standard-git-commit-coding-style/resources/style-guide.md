# Git Commit 风格指南

## 概述

本指南定义了使用 standard-git-commit-coding-style 技能时生成的 commit 消息的标准格式和规范。

## Commit 消息格式

生成的 commit 消息遵循以下格式：

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 各部分说明

1. **type**：提交类型，使用中文
   - feat: 新增功能
   - fix: 修复bug
   - docs: 文档更新
   - style: 代码风格调整
   - refactor: 代码重构
   - test: 测试代码
   - chore: 构建过程或辅助工具的变动

2. **scope**：提交范围，描述变更涉及的模块或文件

3. **subject**：提交主题，简要描述变更内容

4. **body**：提交正文，详细描述变更内容和原因

5. **footer**：提交尾部，包含任务ID等额外信息

## 任务ID格式

如果用户提供了任务ID，会在 footer 部分添加以下格式的信息：

```
Task: <task-id>
```

## 示例

### 基本示例

```
feat(用户模块): 新增用户注册功能

- 添加注册表单验证
- 实现注册逻辑
- 添加用户信息存储
```

### 包含任务ID的示例

```
fix(登录模块): 修复登录失败问题

- 修复密码验证逻辑
- 优化错误提示

Task: task-123
```

## 注意事项

1. 所有 commit 消息使用中文
2. subject 行不超过 50 个字符
3. body 部分每行不超过 72 个字符
4. 保持 commit 消息简洁明了
5. 只提交与变更相关的代码