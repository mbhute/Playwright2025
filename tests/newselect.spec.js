import { test, expect } from  '@playwright/test';
test ('Use of Select Loactor Test',async({page})=>{
await page.goto("https://the-internet.herokuapp.com/dropdown");
await page.getByRole("select",{id:'dropdown'}).click();

})
