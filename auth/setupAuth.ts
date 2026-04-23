// // auth/setupAuth.ts
// import { chromium, FullConfig } from '@playwright/test';
// import { CookiesHelper } from '../utils/cookies';
//
// async function globalSetup(config: FullConfig) {
//     const browser = await chromium.launch();
//     const context = await browser.newContext();
//
//     // Добавляем куки
//     await CookiesHelper.addAuthCookies(context);
//
//     // Переходим на сайт для применения кук
//     const page = await context.newPage();
//     await page.goto('https://l10-ourgold.review.ourgold.ru');
//     await page.waitForLoadState('networkidle');
//
//     // Сохраняем состояние (куки + localStorage)
//     await context.storageState({ path: 'storageState.json' });
//
//     await browser.close();
//     return async () => {};
// }
//
// export default globalSetup;