---
name: e2e-test-scaffolder
description: "Playwright E2E 测试脚手架 - 为 Vue 项目自动初始化 Playwright 环境并生成高质量的端到端测试代码。支持 Element UI 组件测试、自动安装依赖、配置项目等。"
---

# 🛠️ Playwright E2E 测试脚手架

## 1. 技能概览

**Playwright E2E 测试脚手架** 是专为 **Vue 2 + Element UI** 项目设计的智能自动化测试助手。它可以：

- 自动为项目初始化 Playwright 环境
- 安装必要的依赖和浏览器驱动
- 生成符合 `@playwright/test` 规范的 TypeScript 测试代码
- 提供 Element UI 组件的常用测试模板
- 一键执行测试并生成报告

## 2. 核心功能

- **🚀 环境初始化**：自动安装 Playwright 及相关依赖，配置测试环境
- **� 智能模板**：提供多种测试模板（登录、表单、列表、导航等）
- **🎨 Element UI 支持**：内置 Element UI 组件测试方法
- **⚡ 快速执行**：一键运行测试并查看结果
- **� 报告生成**：生成美观的 HTML 测试报告

## 3. 快速开始

### 第一步：初始化 Playwright 环境

如果项目尚未安装 Playwright，请运行：

```bash
# 安装依赖
npm install -D @playwright/test typescript ts-node @types/node

# 安装浏览器
npx playwright install chromium firefox webkit

# 初始化配置
npx playwright init
```

### 第二步：创建测试文件

在 `PlaywrighTests/` 目录下创建测试文件，例如 `login.spec.ts`

### 第三步：运行测试

```bash
# 运行所有测试
npx playwright test

# 运行特定文件
npx playwright test tests/login.spec.ts

# 显示浏览器界面
npx playwright test --headed
```

## 4. 使用指南

### 常见测试场景

#### 场景 1：用户登录测试

```typescript
import { test, expect } from '@playwright/test';

test.describe('用户登录功能', () => {
  test('成功登录', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL(/dashboard/);
  });
});
```

#### 场景 2：表单提交测试

```typescript
import { test, expect } from '@playwright/test';

test('提交表单并验证', async ({ page }) => {
  await page.goto('/form');
  
  await page.fill('[placeholder="请输入姓名"]', '张三');
  await page.selectOption('[placeholder="请选择部门"]', '技术部');
  await page.check('input[type="checkbox"]').nth(0);
  
  await page.click('button:has-text("提交")');
  
  await expect(page.locator('.el-message--success')).toBeVisible();
});
```

#### 场景 3：数据表格测试

```typescript
import { test, expect } from '@playwright/test';

test('数据表格操作', async ({ page }) => {
  await page.goto('/table');
  
  await expect(page.locator('.el-table__row')).not.toHaveCount(0);
  
  await page.click('button:has-text("搜索")');
  await page.waitForLoadState('networkidle');
  
  await page.click('.el-table__row').nth(0).locator('button:has-text("编辑")');
});
```

## 5. Element UI 组件测试工具

### ElementSelect 选择器

```typescript
async function selectOption(page, label, optionText) {
  await page.click(`label:has-text("${label}") + .el-select .el-input`);
  await page.click(`.el-select-dropdown__item:has-text("${optionText}")`);
}
```

### ElementDatePicker 日期选择器

```typescript
async function selectDate(page, label, date) {
  await page.click(`label:has-text("${label}") + .el-date-editor`);
  await page.click(`.el-date-picker__header-label`);
  await page.click(`td:not(.disabled) .el-date-picker__cell:has-text("${date}")`);
}
```

### ElementMessage 消息提示

```typescript
async function expectMessage(page, type, text) {
  const locator = page.locator(`.el-message--${type}`);
  await expect(locator).toBeVisible();
  await expect(locator).toContainText(text);
}
```

## 6. 项目结构

```
fusion-supervise-web/
├── tests/                      # 测试目录
│   ├── login.spec.ts          # 登录测试
│   ├── form.spec.ts           # 表单测试
│   ├── table.spec.ts          # 表格测试
│   └── fixtures/              # 测试数据和页面模型
│       └── login-page.ts
├── playwright.config.ts        # Playwright 配置
└── package.json
```

## 7. 配置文件示例

### playwright.config.ts

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'], ['list']],
  use: {
    baseURL: 'http://localhost:8080',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run serve',
    url: 'http://localhost:8080',
    reuseExistingServer: !process.env.CI,
  },
});
```

## 8. 命令速查

| 命令 | 说明 |
|------|------|
| `npm install -D @playwright/test` | 安装 Playwright |
| `npx playwright install` | 安装浏览器 |
| `npx playwright test` | 运行测试 |
| `npx playwright test --headed` | 带界面运行 |
| `npx playwright show-report` | 查看报告 |
| `npx playwright codegen` | 录制测试 |

## 9. 最佳实践

1. **使用 Page Object 模式**：将页面操作封装成类
2. **合理使用等待**：优先使用 `waitForSelector` 而非固定等待
3. **数据驱动**：使用 `test.use` 或 fixtures 提供测试数据
4. **保持测试独立**：每个测试应该可以独立运行
5. **清理测试数据**：在 `afterEach` 中清理测试产生的数据