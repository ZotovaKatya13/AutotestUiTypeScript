import { Page } from '@playwright/test';

export class LoginLocators {
    constructor(private page: Page) {}

    get profileButton() {
        return this.page.locator('button[aria-label="Профиль"]');
    }

    get locationCity() {
        return this.page.locator('button:has-text(" Да, верно ")');
    }

    get phoneInput() {
        return this.page.locator('#phoneInput');
    }


    get buttonSendingCode() {
        return this.page.locator('button:has-text("Отправить код")')
    }

    get fieldInputCode() {
        return this.page.locator('#code-0')
    }
}