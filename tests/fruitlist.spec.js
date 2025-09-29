import {test,expect} from '@playwright/test';
test('FruitListTest',async({page})=>
    {
        await page.goto('https://omayo.blogspot.com/');

     const countTotalElements=await page.locator("//*[@id='HTML26']/div[1]/ul/li");
  const count =await  countTotalElements.count();
  console.log(`Found ${count} countTotalElements.`);
for (let i = 0; i < count; i++) { 
  
  const text = await countTotalElements.nth(i).innerText();
    console.log(` ${i}: ${text}`);  }  

  });
