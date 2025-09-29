test('Dropdown',async ({page})=>{



    await page.goto("https://jqueryui.com/tooltip/");
      await page.setViewportSize({ width: 1280, height: 800 });
      const frame = page.frameLocator('.demo-frame');
      await frame.locator("//input[@id='age']")
await frame.locator('#some-element-inside-iframe').click();

})
