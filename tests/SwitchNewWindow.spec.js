import { test, expect, chromium } from '@playwright/test';


test('my test', async ({ page }) => {
  
 const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto("https://www.hyrtutorials.com/p/window-handles-practice.html");
  const [newPage] = await Promise.all([
    context.waitForEvent('page'), 
    page.locator("//button[@id='newWindowBtn']").click(), 
  ]);

  await newPage.waitForLoadState();

  console.log('New window title:', await newPage.title());

  await newPage.locator("#firstName").fill("Chnagu");
  await newPage.locator("#lastName").fill("Mangu");
    await newPage.locator("#englishchbx").check();
    await newPage.locator("//button[@id='registerbtn']").click();
const mylabel=await page.locator("//label[text()='Registration is Successful']").getByLabel;
  console.log('The label is :',mylabel );
  await page.bringToFront();  
  
  // Perform some action on parent window to verify focus
  console.log('Parent window title:', await page.title());

});
