//recruitment.spec.js
import { test } from '@playwright/test';
import { setupTestEnvironment } from '../config/browserManager.js';
import { PageFactory } from '../config/PageFactory.js';


test('recruitment page: verify header and click edit', async () => {
  const { page, context } = await setupTestEnvironment();
    const recruitmentPage = PageFactory.create(page, 'recruit');

  

  await recruitmentPage.navigateTo();
  await recruitmentPage.verifyRecruitmentPageHeader();
  await recruitmentPage.searchCanditate();

  await context.close();
});
