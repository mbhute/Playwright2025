import {test,expect} from '@playwright/test';
test('Locators',async ({page})=>{
  await page.goto('https://www.google.com');

  const searchBox = page.locator("//textarea[@name='q']");
  await searchBox.fill('Bank of America');

  await page.waitForSelector('ul[role="listbox"] li');

  const thirdSuggestion = page.locator('ul[role="listbox"] li').nth(2); // 0-indexed
  await thirdSuggestion.click();

  await page.waitForLoadState('load');
  const currentUrl = page.url();
  console.log('Final URL:', currentUrl);


p
})