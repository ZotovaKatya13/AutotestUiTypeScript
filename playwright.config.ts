
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({


    testDir: './tests',
    timeout: 60000,
    retries: 0,
    workers: 1,
    reporter: 'html',

    use: {
        baseURL: 'https://l10-ourgold.review.ourgold.ru',
        headless: false, // Временно для отладки
        viewport: { width: 1280, height: 720 },
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',

        ignoreHTTPSErrors: true,

        launchOptions: {
            args: [
                '--disable-background-networking',
                '--disable-background-timer-throttling',
                '--disable-renderer-backgrounding',
                '--disable-extensions',
                '--disable-features=TranslateUI',
            ],
        },
    },
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                channel: 'chrome',
            },
        },
    ],
});
