// storageState.js
import { chromium } from 'playwright';

export default async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.locator('[name="username"]').fill('Admin');
  await page.locator('[name="password"]').fill('admin123');
  await page.waitForTimeout(5000); // Waits for 5 seconds
  await page.locator('button').click();
  await page.waitForSelector('h6'); // Wait for dashboard

 // await page.context().storageState({ path: 'storageState/user.json' });
  await page.context().storageState({ path: 'user.json' });

  await browser.close();

  
};