import { test, expect } from '@playwright/test';

test.describe('用户登录功能', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('页面加载正常', async ({ page }) => {
    await expect(page.locator('form')).toBeVisible();
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeVisible();
  });

  test('成功登录', async ({ page }) => {
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'admin123');
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('.user-info')).toBeVisible();
  });

  test('用户名密码错误时显示错误提示', async ({ page }) => {
    await page.fill('input[name="username"]', 'wrong');
    await page.fill('input[name="password"]', 'wrong');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('.el-message--error')).toBeVisible();
  });

  test('空表单提交时显示验证错误', async ({ page }) => {
    await page.click('button[type="submit"]');
    
    const errorElements = page.locator('.el-form-item__error');
    await expect(errorElements).not.toHaveCount(0);
  });
});
