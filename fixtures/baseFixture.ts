import { test as base, expect } from '@playwright/test';
// кастомная конфигурация браузера для всех тестов для ускоренной работы

export const test = base.extend({
    context: async ({ browser }, use) => {
        const context = await browser.newContext({
            javaScriptEnabled: true, // включает JS
            ignoreHTTPSErrors: true, // игнорирует ошибки HTTPS
        });

        // ускорение тестов
        await context.route('**/*', (route) => { // Перехватываются ВСЕ запросы страницы
            const blocked = ['image', 'font', 'media']; // Типы ресурсов, которые ты хочешь отключить
            if (blocked.includes(route.request().resourceType())) { // Если запрос — это, например, картинка → отменяем
                return route.abort();
            }
            route.continue(); // Всё остальное (HTML, API, JS) → пропускаем
        });

        await use(context); // Ты "отдаёшь" этот context в тест
        await context.close(); // После теста всё чистится
    },

    // page: async ({ context }, use) => {
    //     const page = await context.newPage();
    //
    //     // 📏 размер окна
    //     await page.setViewportSize({
    //         width: 1920,
    //         height: 1080
    //     });
    //
    //     await use(page);
    // },
});

export { expect };