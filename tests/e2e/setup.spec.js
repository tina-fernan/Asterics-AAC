const { test } = require('@playwright/test');
const { initializeApp } = require('./helpers/initializeApp');

test.use({
    locale: 'de-DE',
    actionTimeout: 10000
});

test('Initialize offline test environment', async ({ page }) => {
    await initializeApp(page);
});