import{test,expect} from '@playwright/test';
test('has title', async ({ page }) => {
await page.goto("https://www.demoblaze.com/");
await expect(page.getByTestId('status')).toHaveText('Submitted');
await expect(page).toHaveTitle('STORE123');
await expect(page.locator("//a[@class='navbar-brand']")).toBeVisible();}) 