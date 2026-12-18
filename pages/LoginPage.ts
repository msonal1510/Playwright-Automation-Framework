import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Update these selectors to match the actual HRMS page.
    this.usernameInput = page.locator("//input[@name='txtUserName']");

    this.passwordInput = page.locator("//input[@name='txtPassword']");

    this.loginButton = page.locator("//input[@name='Submit']");
  }

  async navigateToLoginPage() {
    await this.page.goto(
      process.env.BASE_URL!
    );
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}