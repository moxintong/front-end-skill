# E2E Test Scaffolder Skill

专为 Vue 2 + Element UI 项目设计的 Playwright 测试脚手架。

## 快速开始

### 方法一：使用设置脚本（推荐）

```bash
node .trae/skills/e2e-test-scaffolder/setup-playwright.js
```

这个脚本会自动：
- 安装 Playwright 和相关依赖
- 安装 Chromium 浏览器
- 创建配置文件
- 创建示例测试文件

### 方法二：手动设置

参考 SKILL.md 中的说明进行手动配置。

## 项目结构

```
e2e-test-scaffolder/
├── SKILL.md                      # 技能文档（主要参考）
├── README.md                     # 本文件
├── setup-playwright.js           # 自动设置脚本
└── templates/                    # 模板文件
    ├── playwright.config.ts      # Playwright 配置模板
    ├── login.spec.ts             # 登录测试模板
    ├── form.spec.ts              # 表单测试模板
    ├── table.spec.ts             # 表格测试模板
    └── fixtures/
        └── element-ui-helpers.ts # Element UI 辅助函数
```

## 常用命令

| 命令 | 说明 |
|------|------|
| `npx playwright test` | 运行所有测试 |
| `npx playwright test --headed` | 带浏览器界面运行 |
| `npx playwright test tests/login.spec.ts` | 运行特定测试文件 |
| `npx playwright show-report` | 查看 HTML 测试报告 |
| `npx playwright codegen` | 录制测试脚本 |

## 模板文件说明

### 登录测试 (login.spec.ts)
- 验证登录页面加载
- 测试成功登录流程
- 测试错误登录提示
- 测试表单验证

### 表单测试 (form.spec.ts)
- 测试表单字段验证
- 测试完整表单提交
- 测试表单重置功能
- 包含 Element UI 选择器操作

### 表格测试 (table.spec.ts)
- 测试表格加载
- 测试搜索功能
- 测试分页功能
- 测试编辑和删除操作

### Element UI 辅助函数 (element-ui-helpers.ts)
封装了常用的 Element UI 组件操作：
- `selectOption()` - 下拉选择
- `selectDate()` - 日期选择
- `expectMessage()` - 验证消息提示
- `clickTableButton()` - 表格按钮点击
- 等等...

## 最佳实践

1. **使用 Page Object 模式**：将页面操作封装成类
2. **合理使用等待**：优先使用 `waitForSelector` 而非固定等待
3. **数据驱动**：使用 fixtures 提供测试数据
4. **保持测试独立**：每个测试应该可以独立运行
5. **清理测试数据**：在 `afterEach` 中清理测试产生的数据

## 更多信息

详细使用说明请参考 [SKILL.md](./SKILL.md)
