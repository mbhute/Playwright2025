import {test,expect} from '@playwright/test';
test('contextclick Test',async ({page})=>{
await page.goto("https://the-internet.herokuapp.com/context_menu");

const framelement=await page.locator('#hot-spot');
  let alertMessage = '';

page.on('alert',async dialog => {
    expect(dialog.message()).toBe('You selected a context menu');
        alertMessage = dialog.message();

    await dialog.accept();
  });
  console.log("the alert message is ",alertMessage
    
  );
})
