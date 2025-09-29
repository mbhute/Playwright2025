import{test,expect} from '@playwright/test';
test('Tooltip',async({page})=>{
await page.goto('https://jqueryui.com/tooltip/');
const mytext1=await page.getByTitle()
console.log('the text inside is',await page.locator("//a[text()='Tooltips']").textContent());


})