import { Page } from '@playwright/test';
import { LoginLocators } from './loginLocator';

export class LoginPage {

    readonly locators: LoginLocators;

    constructor(private page: Page) {
        this.locators = new LoginLocators(page);
    }

    async login(phone: string, code: string) {

        await this.locators.locationCity.click();

        await this.locators.profileButton.click();

        await this.locators.phoneInput.click();

        await this.locators.phoneInput.pressSequentially(phone, { delay: 100 });

        await this.locators.buttonSendingCode.click();

        await this.locators.fieldInputCode.click()

        await this.locators.fieldInputCode.pressSequentially(code);
    }
}