import {test,expect} from '@playwright/test';
test('LocatorStrategy' ,async({page})=>
    {

const context = await browser.newContext();

  // 2. Open the first tab
  //This creates a new tab or window (called a Page) within the current browser context.
  const page1 = await context.newPage();
  await page1.goto('https://demoqa.com/browser-windows');
  // 3. Click the button that opens a new tab and wait for it
//Promise.all([...])

//Accepts an array of promises (async tasks) and retrun single task
  const [page2] = await Promise.all([ context.waitForEvent('page'), page1.click('#tabButton') ]); 
  await page2.waitForLoadState();

  // 5. Do something in the new tab
  const text = await page2.locator('body').textContent();
  console.log('Second Tab Content:', text);

  // 6. Switch back to first tab and do something
  await page1.bringToFront();
  const url1 = page1.url();
  console.log('First Tab URL:', url1);})

