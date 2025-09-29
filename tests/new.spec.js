import { test, expect } from  '@playwright/test';
test ('Use of different Loactor Test',async({page})=>{
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await page.getByPlaceholder('Username').fill('Admin');
        const username = await page.getByPlaceholder('Username').inputValue();
  console.log('Username value is:', username);
})