import {test,expect} from '@playwright/test';
test('Filtertest',async ({page})=>{


 await page.goto('https://www.saucedemo.com/');
 await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.getByRole("button",{id:"login-button"}).click();
const locator1=await page.locator("//div[@class='inventory_item_name']").
filter({hasText: 'Sauce Labs Bolt T-Shirt'});
//const locator2=locator1.locator('//button[@xpath="1"]');
//await locator2.click();
})