import { test, expect } from '@playwright/test';

test('muliplewebelements',async({page})=>{

    await page.goto("https://www.demoblaze.com/");
   const totlink= await page.$$('a');
   for(const  link of  totlink)
   {
    const linktext=await link.textContent();

   
   console.log(linktext);}
})
