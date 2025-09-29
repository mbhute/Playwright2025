import { test, expect } from '@playwright/test';
test.use({viewport:{width:1500,height:1000}})
  test('Invalid Login test of orange hrm', async ({ page }) => {

      await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log(+await page.viewportSize().height);
    console.log(+await page.viewportSize().width);
await page.locator("//input[@name='username']").fill('Admin');
await page.locator("//input[@name='password']").fill('pass');
await page.locator('//button[text()=" Login "]').click();
const errormessage=await page.locator("//p[text()='Invalid credentials']").textContent();
console.log("the error message is"+errormessage);
expect(errormessage.includes("Error")).toBeTruthy
});

