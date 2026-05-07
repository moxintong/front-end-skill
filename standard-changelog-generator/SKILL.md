---
name: standard-changelog-generator
description: 根据 Git Commit 记录自动生成结构化的变更日志。当用户需要根据 git 提交记录生成 CHANGELOG.md 文件时调用。
---

# Standard Changelog Generator

## 何时调用本技能

- 当用户需要根据 Git Commit 记录生成变更日志时
- 当用户需要指定时间范围或提交次数来生成变更日志时
- 当用户需要更新项目的 CHANGELOG.md 文件时

## 输入

用户必须提供以下信息：
1. 生成变更日志的时间范围（如：2026-01-01 至 2026-03-05）或提交次数（如：最近 10 次提交）
2. 可选：是否覆盖现有的 CHANGELOG.md 文件

## 输出

- 生成或更新 CHANGELOG.md 文件
- 按提交类型分类的变更记录
- 包含版本号和日期信息

## 功能

1. 根据用户提供的时间范围或提交次数获取 Git Commit 记录
2. 分析提交记录，按类型（feat、fix、docs、style、refactor、test、chore）分类
3. 生成结构化的变更日志内容
4. 将变更日志写入 CHANGELOG.md 文件

## 强制规则

- 变更日志文件必须命名为 CHANGELOG.md
- 生成的变更日志必须包含版本号和日期
- 必须按提交类型分类显示变更内容
- 只处理已提交的 Git 记录，不处理未提交的更改

## 引用的文件

- 示例：examples/input.md、examples/output.md
- 检查清单：resources/checklist.md