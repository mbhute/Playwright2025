import  { test,expect } from '@playwright/test';
test('Mouse',async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/hovers");
    const piclist=await page.locator("//img[@alt='User Avatar']");
    await picklist.hover();
  /*  for (const li of picklist) {
  console.log(await picklist.textContent());*/

})