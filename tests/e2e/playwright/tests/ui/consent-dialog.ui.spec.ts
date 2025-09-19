import { expect, test } from '@playwright/test';
import { ConsentPage } from '../../pages/consent.page';

test.beforeEach(async ({ page }) => {
    await test.step('Go to helloacm homepage', async () => {
        await page.goto('');
    });
});
test.describe('Verify consent dialog', () => {
    test('Verify consent dialog visual', async ({ page }) => {
        const consentPage = new ConsentPage(page);

        await test.step('Consent dialog screenshot', async () => {
            await consentPage.verifyConsentDialogIsVisible();
            await expect(consentPage.consentDialog).toHaveScreenshot();
        });

        await test.step('Open FAG section', async () => {
            await consentPage.openFAQSection();
        });

        await test.step('Consent dialog + FAG screenshot', async () => {
            await expect(consentPage.consentDialog).toHaveScreenshot();
        });

        // ToDo: Walk through FAQ section ...
    });
    test('Verify consent dialog options', async ({ page }) => {
        const consentPage = new ConsentPage(page);

        await test.step('Open consent dialog options modal', async () => {
            await consentPage.openOptionsModal();
        });

        // ToDo: Walk through Options modal
    });

    test('Verify consent dialog vendors list', async () => {
        // ToDo: Walk through Vendors modal
    });

    test('Verify user consent', async () => {});
    // ToDo

    test('Verify user do not consent', async () => {
        // ToDo
    });
});
