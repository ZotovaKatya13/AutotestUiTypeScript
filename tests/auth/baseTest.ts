// fixtures/baseFixture.ts
// import { test as base, expect } from '@playwright/test';
//
// export const test = base.extend({
//     page: async ({ page }, use) => {
//
//         // Устанавливаем размер окна (аналог browserSize)
//         await page.setViewportSize({ width: 1920, height: 1080 });
//
//         // Открываем страницу (аналог pageLoadStrategy = eager)
//         await page.goto('https://l10-ourgold.review.ourgold.ru', {
//             timeout: 90000,
//             waitUntil: 'domcontentloaded' // ← вместо networkidle
//         });
//
//         await use(page);
//     },
// });
//
// export { expect };