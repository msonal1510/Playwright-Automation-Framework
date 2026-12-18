import { test, expect } from '../fixtures/authenticatedFixture';
import { DashboardPage } from '../pages/DashboardPage';

test('Verify Employee module after login', async ({ authenticatedPage}) => {

  // No login code is required here.
  // The fixture has already logged in.

  const dashboard = new DashboardPage(authenticatedPage);

  // Navigate to Employee module
  await dashboard.openEmployeeModule();

 
});