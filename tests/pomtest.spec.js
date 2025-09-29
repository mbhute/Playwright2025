import { test, expect } from '@playwright/test';

test('withoutpomloginpage',async ({page})=>{
    await page.goto("https://www.demoblaze.com/");

    await page.locator("#login2").click();
            await page.locator("#loginusername").fill('pavanaol');

      await page.locator("#loginpassword").fill('test@123')
          const signInButton = page.locator("//*[@id='logInModal']/div/div/div[3]/button[2]");

signInButton.click();

})