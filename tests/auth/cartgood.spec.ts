import { test, expect } from '../../fixtures/baseFixture';
import { GoodLocators } from '../../pages/goodLocator';

test('open ourgold site', async ({ page }) => {
    const goodLocators = new GoodLocators(page);

    await page.goto('https://l10-ourgold.review.ourgold.ru', { waitUntil: 'domcontentloaded' });
    await goodLocators.catalogButton.click();
    await goodLocators.allJewelryLink.click();
    const selectedProductHref = await goodLocators.firstProductCard.getAttribute('href');
    await expect(selectedProductHref).toBeTruthy();
    await goodLocators.firstProductCard.click();
    await goodLocators.addToCartButton.click();
    await expect(goodLocators.addedToCartTitle).toHaveText('Товар добавлен в корзину');
    await goodLocators.goToCartButton.click();
    await expect(goodLocators.cartProductLinkByHref(selectedProductHref!)).toBeVisible();
});
