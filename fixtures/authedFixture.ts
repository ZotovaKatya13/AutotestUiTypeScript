// // # фикстура с куками для авторизованных тестов

import { test as base } from './baseFixture';
import { CookiesHelper } from '../utils/cookies';

// export const test = base.extend({
//     page: async ({ context, page }, use) => {
//         // 🔐 добавляем куки ДО открытия страницы
//         await CookiesHelper.addAuthCookies(context);
//
//         await page.goto('/', {
//             waitUntil: 'domcontentloaded'
//         });
//        // await CookiesHelper.addAuthCookies(context);
//         await use(page);
//     },
// });

export const test = base.extend({
    context: async ({ context }, use) => {
        await CookiesHelper.addAuthCookies(context);

        await use(context);
    },
});




// import { test as base } from './baseFixture';
// import { CookiesHelper } from '../utils/cookies';
//
// export const test = base.extend({
//     context: async ({ context }, use) => {
//         // 🔐 добавляем куки ДО всего
//         await CookiesHelper.addAuthCookies(context);
//
//         await use(context);
//     },
//
//     page: async ({ context, page }, use) => {
//         // 🌐 просто открываем страницу уже с куками
//         await page.goto('https://l10-ourgold.review.ourgold.ru', {
//             waitUntil: 'domcontentloaded',
//         });
//
//         await use(page);
//     },
// });
//
// export { expect } from '@playwright/test';