# 输出示例

## 示例 1：按时间范围生成变更日志

```
正在分析 Git Commit 记录...
时间范围：2026-01-01 至 2026-03-05

生成的变更日志：

# CHANGELOG

## [Unreleased]

### 新功能
- feat(standard-git-commit-coding-style): 新增 git commit 规范化技能

### 文档
- docs(README): 更新项目说明文档

## 执行完成！
CHANGELOG.md 文件已生成。
```

## 示例 2：按提交次数生成变更日志

```
正在分析 Git Commit 记录...
最近 10 次提交

生成的变更日志：

# CHANGELOG

## [Unreleased]

### 新功能
- feat(standard-git-commit-coding-style): 新增 git commit 规范化技能

### 修复
- fix(bug): 修复登录失败问题

## 执行完成！
CHANGELOG.md 文件已生成。
```

## 示例 3：覆盖现有变更日志

```
正在分析 Git Commit 记录...
时间范围：2026-01-01 至 2026-03-05

正在覆盖现有 CHANGELOG.md 文件...

生成的变更日志：

# CHANGELOG

## [Unreleased]

### 新功能
- feat(standard-git-commit-coding-style): 新增 git commit 规范化技能

## 执行完成！
CHANGELOG.md 文件已更新。
```