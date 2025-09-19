import { expect, Locator, Page } from '@playwright/test';

export class ConsentPage {
    readonly page: Page;
    readonly consentDialog: Locator;
    readonly consentButton: Locator;
    readonly doNotConsentButton: Locator;
    readonly manageOptionsButton: Locator;
    readonly learnMoreButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.consentDialog = page.getByRole('dialog', {
            name: /Algorithms, Blockchain and Cloud asks for your consent to use your personal data to:/
        });
        this.consentButton = page.getByRole('button', { name: 'Consent', exact: true });
        this.doNotConsentButton = page.getByRole('button', { name: 'Do not consent', exact: true });
        this.manageOptionsButton = page.getByRole('button', { name: 'Manage options', exact: true });
        this.learnMoreButton = page.getByRole('button', { name: 'Learn more', exact: true });
    }

    async handleConsent(action: 'consent' | 'doNotConsent' | 'manageOptions' = 'consent') {
        if (await this.consentDialog.isVisible()) {
            switch (action) {
                case 'consent':
                    await this.consentButton.click();
                    break;
                case 'doNotConsent':
                    await this.doNotConsentButton.click();
                    break;
                case 'manageOptions':
                    await this.manageOptionsButton.click();
                    break;
            }
        }
    }

    async verifyConsentDialogIsVisible() {
        await expect(this.consentDialog).toBeVisible();
    }

    async openFAQSection() {
        await this.learnMoreButton.click();
    }

    async openOptionsModal() {
        await this.manageOptionsButton.click();
    }
}
