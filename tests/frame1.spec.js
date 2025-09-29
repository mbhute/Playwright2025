import {test,expect} from '@playwright/test';
test('Exp Test with frame',async ({page})=>{



            
    await page.goto('https://the-internet.herokuapp.com/hovers');
 const  imagele1=await page.getByAltText('User Avatar');
  const count =await  imagele1.count();
  console.log(`Found ${count} countTotalElements.`);
for (let i = 0; i < count; i++) { 
      
    const text = await  imagele1.nth(i).hover().innerText();
    console.log(`Text is ${text}`);  }  
// await imagele1.click();
 /*
await imagele1.hover({ force: true, position: { x: 10, y: 10 } });
const text1=await page.getByRole('text',{name: "user1"});
console.log('text is ',text1);*/

});
