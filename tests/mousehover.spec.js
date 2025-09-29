import  { test,expect } from '@playwright/test';

test('mousehover testing',async({page})=>{
  await page.goto("https://www.browserstack.com/guide/mouse-hover-in-selenium");

  // Hover over the products dropdown toggle
  await page.locator("#products-dd-toggle").hover();

  // Hover over the 'Live' link within the dropdown
  await page
    .locator("//a[@title='Live']//div[contains(text(),'Cross')]")
    .hover();

  // Wait for a few seconds to observe the hover effect
  await page.waitForTimeout(3000);

})
