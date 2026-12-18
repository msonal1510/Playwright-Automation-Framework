import { test, expect } from '../fixtures/authenticatedFixture';
import { DashboardPage } from '../pages/DashboardPage';

test('Verify Employee module after login', async ({authenticatedPage}) => {

  // Login is already completed by the fixture.

  const dashboard = new DashboardPage(authenticatedPage);

  // Navigate to Employee module
  await dashboard.openEmployeeModule();

  
});