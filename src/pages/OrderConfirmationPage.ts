import { Page, Locator } from '@playwright/test';

export class OrderConfirmationPage {
  readonly page: Page;
  readonly successTitle: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.successTitle = page.locator('.complete-header');
    this.backHomeButton = page.locator('#back-to-products');
  }

  async getSuccessMessage() {
    return this.successTitle.textContent();
  }
}
