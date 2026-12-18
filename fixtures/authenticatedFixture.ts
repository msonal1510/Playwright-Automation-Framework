import { test as base, expect, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type HRMSFixtures = {authenticatedPage: Page;};

export const test = base.extend<HRMSFixtures>({authenticatedPage: async ({ page }, use) => {

    // 1. Create LoginPage object
     const loginPage = new LoginPage(page);

    // 2. Open HRMS login page
   
    await loginPage.navigateToLoginPage();

    // 3. Read credentials from .env
    const username = process.env.HRMS_USERNAME!;
    const password = process.env.HRMS_PASSWORD!;

    // 4. Login through UI
    await loginPage.login(username, password);

    // 5. Verify successful login
    // Replace this URL assertion if your app redirects elsewhere.
    await expect(page).not.toHaveURL(/login\.php/i);

    // 6. Give the authenticated page to the test
    await use(page);

    // 7. Teardown: runs after the test using this fixture
    // Add logout or test-data cleanup here if required.
  },
});

export { expect };