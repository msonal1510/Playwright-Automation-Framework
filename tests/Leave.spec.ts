import { test, expect } from '../fixtures/authenticatedFixture';
import { DashboardPage } from '../pages/DashboardPage';

test('Verify Leave Management module after login', async ({
  authenticatedPage
}) => {

  // Login is already completed by the fixture.

  const dashboard = new DashboardPage(authenticatedPage);

  // Navigate to Leave Management
  await dashboard.openLeaveModule();


});