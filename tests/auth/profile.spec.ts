import { CookiesHelper } from '../../utils/cookies';
import { test, expect } from '../../fixtures/baseFixture';

test('auth via cookies', async ({ context, page }) => {
    await CookiesHelper.addAuthCookies(context);

    await page.goto('/profile', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('.profile-common-head__title').first()).toBeVisible();

    await expect
        .poll(async () => {
            const cookies = await context.cookies();
            return cookies.find((cookie) => cookie.name === 'www_l10__user__token')?.value ?? '';
        })
        .not.toBe('');
        
});