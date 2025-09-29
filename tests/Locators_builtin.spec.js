/*
page.getByRole() to locate by explicit and implicit accessibility attributes.
page.getByText() to locate by text content.
page.getByLabel() to locate a form control by associated label's text.
page.getByPlaceholder() to locate an input by placeholder.
page.getByAltText() to locate an element, usually image, by its text alternative.
page.getByTitle() to locate an element by its title attribute.
page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured).
await page.getByLabel('User Name').fill('John');

await page.getByLabel('Password').fill('secret-password');*/
import { test, expect } from  '@playwright/test';
test ('Use of different Loactor Test',async({page})=>{
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
const logo=await page.locator("//img[@alt='company-branding']");
await expect(logo).toBeVisible();
const logotext=await page.locator("//div[@class='orangehrm-login-branding']")
console.log('mytest is ',await logotext.textContent);

//await page.getByPlaceholder('Username').fill('Admin');
/*await page.getByRole('textbox',{name:"username"}).fill('Admin');
await page.getByRole('textbox',{name:"password"}).fill('admin123');
await page.waitForTimeout(10000);
await page.getByRole('button',{name:" Login "}).click();
await page.waitForTimeout(10000);

await page.getByAltText('profile picture').click();
//Used Filter concept
await page.getByText("Logout").click();
await page.waitForTimeout(10000);


//await page.locator("//*[@id='app']/div[1]/div/div[1]/div/div[2]/div[2]/form/div[3]/button").click();
  // Output the result
  /*
  const errormessage= await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']");
    await expect(errorMessageLocator).toBeVisible(); 
  const errorMessage = await errorMessageLocator.textContent();
  console.log('Error Message:', errorMessage);

page.on("console",msg=>{
  if(msg.type="error")
    console.log(msg.text());
})

*/
})