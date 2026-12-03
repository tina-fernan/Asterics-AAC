const { expect } = require('@playwright/test');
const path = require('node:path');

async function initializeApp(page) {
    await page.goto('/');

    // Create offline user
    await page.getByRole('button', {
        name: /Offline-User hinzufügen/
    }).click();

    await page.locator('#inputUser').fill('test-user');

    await page.getByRole('button', {
        name: 'User hinzufügen',
        exact: true
    }).click();

    // Import backup
    await page.locator('#inputFileBackup').setInputFiles(
        path.join(__dirname, '../fixtures/default-grid-backup.grd')
    );

    await expect(
        page.getByText('Import erfolgreich!', { exact: true })
    ).toBeVisible({ timeout: 60000 });

    await expect(
        page.getByText('44 grid(s) imported', { exact: true })
    ).toBeVisible();

    await page.getByRole('button', {
        name: /OK/
    }).click();

    // Open main communication board
    await page.getByRole('button', {
        name: 'Öffnen',
        exact: true
    }).click();

    // Verify initial state
    await expect(
        page.getByRole('button', {
            name: 'Essen, Navigation',
            exact: true
        })
    ).toBeVisible();

    await expect(
        page.getByRole('button', {
            name: /Sammel-Element/
        })
    ).toHaveAccessibleName(', Sammel-Element');
}

module.exports = { initializeApp };