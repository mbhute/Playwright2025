import { test, expect } from '@playwright/test';

test('ProductListTest',async({page})=>{
        await page.goto("https://www.demoblaze.com/");
const products=await page.$$('//h4/a[@class="hrefch"]');
for(const prod of products)
{
    const prodName =await prod.allTextContents();;
    console.log(prodName);
}
})
