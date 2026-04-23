//  # ТЕСТЫ АВТОРИЗОВАННОГО (с куками)
//import { test as base } from '../../fixtures/baseFixture';
import { CookiesHelper } from '../../utils/cookies';
import { test, expect } from '../../fixtures/authFixture';


    // test('Авторизация через куки', async ({ page }) => {
    //     await page.goto('/');
    //
    //     await page.reload();
    //     await page.waitForTimeout(3000);
    //
    // });
test('auth via cookies', async ({ context, page }) => {
    // await context.addCookies([
    //     {
    //         name: 'www_l10__user__token',
    //         value: '...',
    //         url: 'https://l10-ourgold.review.ourgold.ru',
    //     },
    //     {
    //         name: 'www_l10__user__login_attempt',
    //         value: '1776877192706',
    //         url: 'https://l10-ourgold.review.ourgold.ru',
    //     }
    // ]);

    await page.goto('/');
    await context.addCookies([
        {
            name: 'www_l10__user__token',
            value: 'ce1daecd7ac9cb8129335df5c1935e16d1ecc2266a768f8c3f0642bc8d72e4d1',
            url: 'https://l10-ourgold.review.ourgold.ru',
        },
        {
            name: 'www_l10__user__login_attempt',
            value: '1776877192706',
            url: 'https://l10-ourgold.review.ourgold.ru',
        }
    ]);
    await page.reload();

    const cookies = await context.cookies();
    console.log(cookies);

    await expect(page.locator('.profile-common-head__title')).toBeVisible();
});