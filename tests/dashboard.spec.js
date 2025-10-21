//dashboard.spec.js
import { test } from '@playwright/test';
import { setupTestEnvironment } from '../config/browserManager.js';
import { PageFactory } from '../config/PageFactory.js';


test('Dashboard: verify header and click detail', async () => {
  const { page, context } = await setupTestEnvironment();

   const dashboardPage = PageFactory.create(page, 'dashboard');

  await dashboardPage.navigateTo();
  await dashboardPage.verifyDashboardHeader();
  await dashboardPage.clickDetailButton();

  await context.close();
});
