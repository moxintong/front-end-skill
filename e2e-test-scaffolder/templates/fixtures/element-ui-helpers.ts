import { Page, Locator, expect } from '@playwright/test';

export class ElementUIHelpers {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async selectOption(label: string, optionText: string) {
    await this.page.click(`label:has-text("${label}") + .el-select .el-input`);
    await this.page.click(`.el-select-dropdown__item:has-text("${optionText}")`);
  }

  async selectDate(label: string, day: string) {
    await this.page.click(`label:has-text("${label}") + .el-date-editor`);
    await this.page.click(`td:not(.disabled) .el-date-picker__cell:has-text("${day}")`);
  }

  async expectMessage(type: 'success' | 'warning' | 'info' | 'error', text: string) {
    const locator = this.page.locator(`.el-message--${type}`);
    await expect(locator).toBeVisible();
    await expect(locator).toContainText(text);
  }

  async expectDialogVisible() {
    await expect(this.page.locator('.el-dialog')).toBeVisible();
  }

  async clickDialogButton(text: string) {
    await this.page.click(`.el-dialog__footer button:has-text("${text}")`);
  }

  async getTableRows(): Promise<Locator> {
    return this.page.locator('.el-table__row');
  }

  async getTableHeader(): Promise<Locator> {
    return this.page.locator('.el-table__header');
  }

  async clickTableButton(rowIndex: number, buttonText: string) {
    const row = this.page.locator('.el-table__row').nth(rowIndex);
    await row.locator(`button:has-text("${buttonText}")`).click();
  }

  async fillInput(placeholder: string, value: string) {
    await this.page.fill(`[placeholder="${placeholder}"]`, value);
  }

  async clickButton(text: string) {
    await this.page.click(`button:has-text("${text}")`);
  }

  async checkRadioByText(text: string) {
    await this.page.click(`.el-radio:has-text("${text}")`);
  }

  async checkCheckboxByIndex(index: number) {
    await this.page.check('input[type="checkbox"]').nth(index);
  }

  async waitForLoading() {
    await this.page.waitForSelector('.el-loading-mask', { state: 'hidden', timeout: 30000 });
  }

  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }
}

export function useElementUI(page: Page) {
  return new ElementUIHelpers(page);
}
