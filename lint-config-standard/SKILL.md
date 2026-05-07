---
name: "lint-config-standard"
description: "一键注入团队统一的ESLint, Prettier, Stylelint配置规则。Invoke when user needs to set up or update code linting and formatting standards for Vue2 projects."
---

# Lint Config Standard

为 Vue2 项目一键注入团队统一的 ESLint、Prettier 和 Stylelint 配置规则。

## 功能说明

- 注入统一的 ESLint 配置（基于 Vue2）
- 注入统一的 Prettier 配置
- 注入统一的 Stylelint 配置
- 自动安装所需依赖
- 配置 VSCode 的自动格式化和 ESLint 自动修复

## 使用步骤

### 方法一：使用自动化脚本（推荐）

#### Windows 用户：
```powershell
# 在项目根目录运行
& .traecli/skills/lint-config-standard/scripts/setup.ps1
```

#### macOS/Linux 用户：
```bash
# 在项目根目录运行
chmod +x .traecli/skills/lint-config-standard/scripts/setup.sh
.traecli/skills/lint-config-standard/scripts/setup.sh
```

### 方法二：手动配置

如果自动化脚本无法运行，可以手动执行以下步骤：

#### 1. 备份现有配置
```bash
# 备份现有配置文件（如果存在）
mkdir -p .config-backup
cp .eslintrc.js .prettierrc .stylelintrc.js .eslintignore .prettierignore .stylelintignore .config-backup/ 2>/dev/null || true
```

#### 2. 复制配置文件
```bash
cp .traecli/skills/lint-config-standard/templates/eslintrc.js .eslintrc.js
cp .traecli/skills/lint-config-standard/templates/prettierrc .prettierrc
cp .traecli/skills/lint-config-standard/templates/stylelintrc.js .stylelintrc.js
cp .traecli/skills/lint-config-standard/templates/eslintignore .eslintignore
cp .traecli/skills/lint-config-standard/templates/prettierignore .prettierignore
cp .traecli/skills/lint-config-standard/templates/stylelintignore .stylelintignore
```

#### 3. 安装依赖
```bash
npm install --save-dev @babel/eslint-parser eslint eslint-config-prettier eslint-plugin-prettier eslint-plugin-vue prettier stylelint stylelint-config-prettier stylelint-config-rational-order stylelint-config-standard stylelint-declaration-block-no-ignored-properties stylelint-order stylelint-scss
```

#### 4. 配置 VSCode
创建或编辑 `.vscode/settings.json`：
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "vue",
    "html"
  ],
  "[javascript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[vue]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[css]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[scss]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  },
  "[json]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

## 验证方法

配置完成后，请按以下步骤验证：

### 1. 安装 VSCode 扩展
确保已安装以下 VSCode 扩展：
- **ESLint** (dbaeumer.vscode-eslint)
- **Prettier - Code formatter** (esbenp.prettier-vscode)
- **Stylelint** (stylelint.vscode-stylelint)

### 2. 验证 lint 命令
运行以下命令检查是否有 lint 错误：
```bash
npm run lint
```

如果没有配置 lint 脚本，可以在 package.json 中添加：
```json
{
  "scripts": {
    "lint": "vue-cli-service lint"
  }
}
```

### 3. 验证自动格式化
1. 在 VSCode 中打开任意一个 .js 或 .vue 文件
2. 修改代码格式（例如：调整缩进、添加多余空格）
3. 按 `Ctrl+S` (Windows) 或 `Cmd+S` (Mac) 保存文件
4. 确认代码是否被自动格式化

### 4. 验证 ESLint 自动修复
1. 在代码中故意制造一个简单的 ESLint 错误（例如：声明但未使用的变量）
2. 保存文件
3. 确认错误是否被自动修复

### 5. 验证 Vue 组件
1. 打开一个 Vue 组件文件
2. 检查底部状态栏是否有 ESLint 图标显示
3. 确认代码中是否有红色或黄色波浪线提示问题

### 6. 验证 Stylelint
1. 打开一个 CSS 或 SCSS 文件
2. 检查是否有 Stylelint 警告或错误提示

## 常见问题

### Q: 保存时没有自动格式化怎么办？
A: 请检查：
1. VSCode 扩展是否已安装并启用
2. `.vscode/settings.json` 配置是否正确
3. VSCode 右下角是否显示了 Prettier/ESLint 图标

### Q: 如何恢复旧配置？
A: 自动化脚本会自动备份配置文件到 `.config-backup-*` 目录，你可以手动复制回来。

### Q: 可以自定义配置规则吗？
A: 可以。配置文件注入后，你可以根据团队需要修改 `.eslintrc.js`、`.prettierrc` 和 `.stylelintrc.js` 文件。

## 配置说明

### ESLint 规则
- 基于 Vue2 推荐配置
- 集成 Prettier
- 关闭了部分过于严格的规则（如单文件组件命名、未使用变量等）

### Prettier 规则
- 2 空格缩进
- 单引号
- 不使用分号
- 最大行宽 120 字符
- 箭头函数参数不使用括号

### Stylelint 规则
- 标准 CSS 规则
- 属性按合理顺序排序
- 支持 SCSS
- 兼容 Prettier
