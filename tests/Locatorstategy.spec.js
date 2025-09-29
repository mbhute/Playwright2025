import { test, expect } from '@playwright/test';

test('myLocatorstrategy',async({page})=>{


    await page.goto("https://www.demoblaze.com/");
   await page.locator('id=login2').click();
//await page.click('//a[@id="login2"]');
await page.locator('#loginusername').fill('pavanol');
await page.fill('#loginpassword','test@123');
//Verify logout link presence

await page.click("//button[text()='Log in']");
//Assertion to check ogout button existed 
const logoutlink=await page.locator("//a[text()='Log out']");
await expect(logoutlink).toBeVisible();
})