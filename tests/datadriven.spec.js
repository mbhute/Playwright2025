import{test,expect} from '@playwright/test'
import fs from 'fs';
const path='testdata/saucedata.json'
const idata=JSON.parse(fs.readFileSync(path,'utf8'))
for(const user of idata){
    test(`Login with saucedemo user ${user.username}`, async ({ page }) => {
    await page.goto('https://www.saucedemo.com/')
await page.fill('#user-name',user.username)
await page.fill('#password',user.password)
await page.click('#login-button')
    }

);
    }
