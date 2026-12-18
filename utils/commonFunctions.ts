import { Page } from '@playwright/test';

export class CommonFunctions {
  constructor(private readonly page: Page) {}

  async refreshPage(): Promise<void> {
    await this.page.reload();
  }

  async currentUrl(): Promise<string> {
    return this.page.url();
  }

  async clearCookies(): Promise<void> {
    await this.page.context().clearCookies();
  }
}
