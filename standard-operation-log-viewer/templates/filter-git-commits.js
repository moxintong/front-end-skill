#!/usr/bin/env node

/**
 * Git 提交记录筛选工具
 * 支持按时间、操作人、模块、关键词筛选 Git 提交记录
 * 输出筛选结果到 gitlab-commits.md 文件
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// 检查当前目录是否为 Git 仓库
function checkGitRepository() {
  try {
    execSync('git rev-parse --is-inside-work-tree', { stdio: 'ignore' });
    return true;
  } catch (error) {
    console.error('错误：当前目录不是 Git 仓库');
    process.exit(1);
  }
}

// 构建 Git 命令
function buildGitCommand(filters) {
  let command = 'git log --pretty=format:"%H|%an|%ae|%ad|%s" --date=iso';
  
  // 添加时间范围筛选
  if (filters.startDate && filters.endDate) {
    command += ` --since="${filters.startDate}" --until="${filters.endDate}"`;
  }
  
  // 添加作者筛选
  if (filters.author) {
    command += ` --author="${filters.author}"`;
  }
  
  // 添加关键词筛选
  if (filters.keyword) {
    command += ` --grep="${filters.keyword}"`;
  }
  
  // 添加模块筛选
  if (filters.module) {
    command += ` -- ${filters.module}`;
  }
  
  return command;
}

// 执行 Git 命令并解析结果
function getCommits(filters) {
  const command = buildGitCommand(filters);
  
  try {
    const output = execSync(command, { encoding: 'utf8' });
    const lines = output.trim().split('\n');
    
    return lines.map(line => {
      const [hash, author, email, date, message] = line.split('|');
      return {
        hash,
        shortHash: hash.substring(0, 8),
        author,
        email,
        date,
        message
      };
    });
  } catch (error) {
    console.error('执行 Git 命令失败:', error.message);
    return [];
  }
}

// 获取提交的变更统计
function getCommitStats(commitHash) {
  try {
    const command = `git show --stat ${commitHash}`;
    const output = execSync(command, { encoding: 'utf8' });
    
    // 解析变更统计
    const statLines = output.split('\n');
    const changedFilesLine = statLines.find(line => line.includes('files changed'));
    
    let changedFiles = 0;
    let additions = 0;
    let deletions = 0;
    
    if (changedFilesLine) {
      const matches = changedFilesLine.match(/(\d+) files changed, (\d+) insertions\(\+\), (\d+) deletions\(-\)/);
      if (matches) {
        changedFiles = parseInt(matches[1]);
        additions = parseInt(matches[2]);
        deletions = parseInt(matches[3]);
      }
    }
    
    // 获取变更的文件列表
    const filesCommand = `git show --name-only --pretty=format: ${commitHash}`;
    const filesOutput = execSync(filesCommand, { encoding: 'utf8' });
    const files = filesOutput.trim().split('\n').filter(file => file);
    
    return {
      changedFiles,
      additions,
      deletions,
      files
    };
  } catch (error) {
    return {
      changedFiles: 0,
      additions: 0,
      deletions: 0,
      files: []
    };
  }
}

// 生成筛选结果文件
function generateResultFile(commits, filters) {
  const resultPath = path.join(__dirname, '..', 'gitlab-commits.md');
  
  let content = '# GitLab 提交记录筛选结果\n\n';
  
  // 添加筛选条件
  content += '## 筛选条件\n';
  content += `- 时间范围：${filters.startDate || '无'} 至 ${filters.endDate || '无'}\n`;
  content += `- 操作人：${filters.author || '无'}\n`;
  content += `- 模块：${filters.module || '无'}\n`;
  content += `- 关键词：${filters.keyword || '无'}\n\n`;
  
  // 添加提交记录
  content += '## 提交记录\n\n';
  
  let totalCommits = 0;
  let totalFiles = 0;
  let totalAdditions = 0;
  let totalDeletions = 0;
  
  if (commits.length === 0) {
    content += '暂无符合条件的提交记录\n';
  } else {
    commits.forEach(commit => {
      const stats = getCommitStats(commit.hash);
      
      content += `### 提交 ID: ${commit.shortHash}\n`;
      content += `- 作者：${commit.author} <${commit.email}>\n`;
      content += `- 日期：${commit.date}\n`;
      content += `- 消息：${commit.message}\n`;
      content += `- 变更文件：${stats.files.join(', ')}\n`;
      content += `- 变更统计：${stats.additions}+ / ${stats.deletions}-\n\n`;
      
      totalCommits++;
      totalFiles += stats.changedFiles;
      totalAdditions += stats.additions;
      totalDeletions += stats.deletions;
    });
  }
  
  // 添加统计信息
  content += '## 统计信息\n';
  content += `- 总提交数：${totalCommits}\n`;
  content += `- 总变更文件数：${totalFiles}\n`;
  content += `- 总添加行数：${totalAdditions}\n`;
  content += `- 总删除行数：${totalDeletions}\n`;
  
  // 写入文件
  fs.writeFileSync(resultPath, content);
  console.log(`筛选结果已生成到：${resultPath}`);
}

// 主函数
function main() {
  // 检查 Git 仓库
  checkGitRepository();
  
  // 示例筛选条件（实际使用时从用户输入获取）
  const filters = {
    startDate: process.argv[2] || '',
    endDate: process.argv[3] || '',
    author: process.argv[4] || '',
    module: process.argv[5] || '',
    keyword: process.argv[6] || ''
  };
  
  console.log('正在筛选 Git 提交记录...');
  console.log('筛选条件:', filters);
  
  // 获取提交记录
  const commits = getCommits(filters);
  
  // 生成结果文件
  generateResultFile(commits, filters);
}

// 执行主函数
if (require.main === module) {
  main();
}

module.exports = {
  checkGitRepository,
  buildGitCommand,
  getCommits,
  getCommitStats,
  generateResultFile,
  main
};
