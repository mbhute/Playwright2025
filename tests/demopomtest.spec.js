import { test,expect } from "@playwright/test";
import {LoginPage} from '../Pages/LoginPage';
import { console } from "inspector";
test('test',async({page})=>{
const login=new LoginPage(page);
await login.gotoLoginPage();
await login.entercred('pavanol','test@123');
await page.waitForTimeout(3000);
console.log("the page title is"+page.getByTitle);
})