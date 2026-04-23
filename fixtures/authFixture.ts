//import { test as base } from './baseFixture';

// фикстура без куки для не авторизованных тестов
//
// export const test = base.extend({
//     page: async ({ page }, use) => {
//         await page.goto('https://l10-ourgold.review.ourgold.ru', {
//             waitUntil: 'domcontentloaded'
//         });
//         await use(page);
//     },
// });
// fixtures/authedFixture.ts
import { test as base, expect } from '@playwright/test';

export const test = base;
export { expect };