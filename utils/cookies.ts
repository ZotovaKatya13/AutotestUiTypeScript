// utils/cookies.ts
import { BrowserContext } from '@playwright/test';

export class CookiesHelper {
    static async addAuthCookies(context: BrowserContext) {
        
        await context.addCookies([
            {
                name: 'www_l10__user__token',
                value: 'a14c9e1e29cec92889dcc2fb216cfd67fe6ca5cf70ef3fe1000a8d786a756bea',
                domain: 'l10-ourgold.review.ourgold.ru',
                path: '/',
                httpOnly: true,
                secure: true,
                sameSite: 'Lax',
            },
            {
                name: 'www_l10__user__login_attempt',
                value: '1776877192706',
                domain: 'l10-ourgold.review.ourgold.ru',
                path: '/',
                httpOnly: false, 
                secure: true,
                sameSite: 'Lax',
            }
        ]);
    }
}
