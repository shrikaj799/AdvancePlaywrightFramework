import { Page, Locator } from '@playwright/test';

export class CheckTwoPage {
  readonly page: Page;
  readonly finishButton: Locator;
  readonly totalLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.finishButton = page.locator('#finish');
    this.totalLabel = page.locator('.summary_total_label');
  }

  async finishOrder() {
    await this.finishButton.click();
  }
}
