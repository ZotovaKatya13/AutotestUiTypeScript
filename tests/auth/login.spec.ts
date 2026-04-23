//  # ТЕСТ ЛОГИНА (без кук)

import { expect } from '@playwright/test';
import { test } from '../../fixtures/authFixture'; // ← без кук!
import { LoginPage } from '../../pages/loginPage';
import { usersData } from '../../data/usersData';


test('login with valid phone', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = usersData.default;

    await page.goto('/');
    await loginPage.login(user.phone, user.code);
    // Проверяем, что авторизация прошла успешно
   // page.locator('.profile-common-head__title', { hasText: 'Заказы' })

    await expect(
        page.locator('.profile-common-head__title', { hasText: 'Заказы' })
    ).toBeVisible();
});