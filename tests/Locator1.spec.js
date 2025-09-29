//const {test,expect}=require('@playwright/test')
import { test, expect } from '@playwright/test';
test('Login test of orange hrm', async ({ page }) => {
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
await page.locator('//input[@name="username"]').fill('Admin');
await page.locator('//input[@name="password"]').fill('admin123');
await page.locator('//button[text()=" Login "]').click();
await expect(page).toHaveURL(/dashboard/);
const countTotalElements=await page.locator('//ul/li/a');
const count = await countTotalElements.count();
  console.log(`Found ${count} countTotalElements.`);
for (let i = 0; i < count; i++) { const text = await countTotalElements.nth(i).innerText();
    console.log(` ${i}: ${text}`);  }  });