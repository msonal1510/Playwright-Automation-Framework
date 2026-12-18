import { Page, Locator } from '@playwright/test';

export class DashboardPage  {
  readonly page: Page;
  readonly employeeMenu: Locator;
  readonly leaveMenu: Locator;

  constructor(page: Page) {
    this.page = page;

    // Update names/selectors to match your HRMS navigation.
    this.employeeMenu = page.getByText('PIM', { exact: true });


    this.leaveMenu = page.getByText('Leave', {exact: true });

  }

  async openEmployeeModule() {
    await this.employeeMenu.click();
  }



  async openLeaveModule() {
    await this.leaveMenu.click();
  }
}