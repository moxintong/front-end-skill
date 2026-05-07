import { test, expect } from '@playwright/test';

test.describe('表单功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/form');
  });

  async function selectOption(page, label, optionText) {
    await page.click(`label:has-text("${label}") + .el-select .el-input`);
    await page.click(`.el-select-dropdown__item:has-text("${optionText}")`);
  }

  test('表单字段验证', async ({ page }) => {
    await page.click('button:has-text("提交")');
    
    const errorElements = page.locator('.el-form-item__error');
    await expect(errorElements).not.toHaveCount(0);
  });

  test('填写并提交表单', async ({ page }) => {
    await page.fill('[placeholder="请输入姓名"]', '张三');
    await page.fill('[placeholder="请输入邮箱"]', 'zhangsan@example.com');
    await page.fill('[placeholder="请输入电话"]', '13800138000');
    
    await selectOption(page, '部门', '技术部');
    
    await page.check('input[type="radio"]').first();
    
    await page.fill('[placeholder="请输入备注"]', '这是测试备注');
    
    await page.click('button:has-text("提交")');
    
    await expect(page.locator('.el-message--success')).toBeVisible();
  });

  test('重置表单', async ({ page }) => {
    await page.fill('[placeholder="请输入姓名"]', '测试数据');
    await page.click('button:has-text("重置")');
    
    const inputValue = await page.locator('[placeholder="请输入姓名"]').inputValue();
    expect(inputValue).toBe('');
  });
});
