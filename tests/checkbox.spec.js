import {test,expect} from '@playwright/test';
test('checboxtest',async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/checkboxes");
const mycheckbox1=await page.locator('//input[@type="checkbox"][1]');
await mycheckbox1.check();
await expect(page.locator('//input[@type="checkbox"][1]')).toBeChecked();

await expect(page.locator('//input[@type="checkbox"][1]')).toBeChecked();
})