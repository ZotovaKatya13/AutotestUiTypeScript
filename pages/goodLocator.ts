import { Page } from '@playwright/test';

export class GoodLocators {
    constructor(private page: Page) {}

    get catalogButton() {
        return this.page.getByRole('button', { name: 'Каталог' });
    }

    get allJewelryLink() {
        return this.page.getByRole('link', { name: 'Все украшения' });
    }

    get firstProductCard() {
        return this.page.locator('.product-card').first();
    }

    get addToCartButton() {
        return this.page.locator('#cartBtn');
    }

    get addedToCartTitle() {
        return this.page.locator('.product_added_to_cart_panel__title');
    }

    get goToCartButton() {
        return this.page.getByRole('button', { name: 'Перейти в корзину' });
    }

    get cartProductLink() {
        return this.page.locator(
            'xpath=//a[contains(@class,"basket__top-left-body-item-section-right-main-link")]',
        );
    }

    cartProductLinkByHref(productHref: string) {
        return this.page.locator(
            `xpath=//a[contains(@class,"basket__top-left-body-item-section-right-main-link") and @href="${productHref}"]`,
        );
    }
}
