import { test, expect } from '../../fixtures/baseFixture';
import { LoginPage } from '../../pages/loginPage';
import { usersData } from '../../data/usersData';

test('login with valid phone', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = usersData.default;

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await loginPage.login(user.phone, user.code);
    await expect(page.locator('.profile-common-head__title', { hasText: 'Заказы' }).first()).toBeVisible();
});