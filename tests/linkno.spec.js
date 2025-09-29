import {test,expect} from '@playwright/test';
test('Noofvalidlinks',async ({page})=>{



    await page.goto("https://www.amazon.com/");
      const links = await page.getByRole('link');
  const count = await links.count();

  // Print the count
  console.log(`Total number of links on the page: ${count}`);

});
