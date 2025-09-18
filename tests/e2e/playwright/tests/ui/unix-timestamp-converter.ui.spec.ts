import { test } from '@playwright/test';
import { ConsentPage } from '../../pages/consent.page';

test.beforeEach(async ({ page }) => {
    await test.step('Go to Unix Timestamp Converter page', async () => {
        await page.goto('/tools/unix-timestamp-converter/');
    });
    await test.step('Accept consent dialog', async () => {
        const consentPage = new ConsentPage(page);
        await consentPage.handleConsent('consent');
    });
});
test.describe('Verify Unix Timestamp Converter page', () => {
    test('Verify consent dialog visual', async ({ page }) => {});
});
