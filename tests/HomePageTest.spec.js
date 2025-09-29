const{test,expect}=require('@playwright/test');

test('Home Page',async ({page})=>{

await page.goto('https://www.demoblaze.com/index.html');

const PageTitle=page.title();
console.log('PageTitle is ',PageTitle);

await expect(page).toHaveTitle('STORE');

const pageURL=page.url();
console.log('Page URL is :',pageURL);

await expect(page).toHaveURL('https://www.demoblaze.com/index.html');
    
await page.close();

})