import { test, expect } from '@playwright/test';

test.describe('数据表格功能测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/table');
  });

  test('表格加载正常', async ({ page }) => {
    await expect(page.locator('.el-table')).toBeVisible();
    await expect(page.locator('.el-table__header')).toBeVisible();
  });

  test('表格有数据显示', async ({ page }) => {
    await page.waitForLoadState('networkidle');
    const rows = page.locator('.el-table__row');
    const count = await rows.count();
    expect(count).toBeGreaterThan(0);
  });

  test('搜索功能', async ({ page }) => {
    await page.fill('[placeholder="请输入搜索内容"]', '测试');
    await page.click('button:has-text("搜索")');
    await page.waitForLoadState('networkidle');
    
    const firstRow = page.locator('.el-table__row').first();
    await expect(firstRow).toContainText('测试');
  });

  test('分页功能', async ({ page }) => {
    const nextPageBtn = page.locator('.el-pager li').last();
    if (await nextPageBtn.isVisible()) {
      await nextPageBtn.click();
      await page.waitForLoadState('networkidle');
      const activePage = page.locator('.el-pager li.is-active');
      await expect(activePage).toContainText('2');
    }
  });

  test('编辑功能', async ({ page }) => {
    await page.click('.el-table__row').first().locator('button:has-text("编辑")');
    await expect(page.locator('.el-dialog')).toBeVisible();
  });

  test('删除功能', async ({ page }) => {
    await page.click('.el-table__row').first().locator('button:has-text("删除")');
    await expect(page.locator('.el-message-box')).toBeVisible();
    await page.click('.el-message-box__btns button:has-text("取消")');
  });
});
