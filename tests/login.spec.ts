import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('HRMS Login Tests', () => {

  test('Verify successful login with valid credentials', async ({ page }) => {

    // Create LoginPage object
    const loginPage = new LoginPage(page);

    // Navigate to HRMS login page
    await loginPage.navigateToLoginPage();

    // Enter credentials and login
    await loginPage.login(
      process.env.HRMS_USERNAME!,
      process.env.HRMS_PASSWORD!
    );

    // Verify successful login
    await expect(page).not.toHaveURL(/login\.php/i);

    console.log('Login successful');

  });

});