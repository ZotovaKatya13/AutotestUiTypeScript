// import { test as setup } from '@playwright/test';
//
// setup('authenticate', async ({ page }) => {
//     await page.goto('/login');
//
//     await page.fill('#phoneInput', '9696791313');
//     await page.click('button:has-text("Отправить код")');
//
//     await page.fill('#code-0', '11111');
//
//     await page.context().storageState({ path: 'auth/auth.json' });
// });