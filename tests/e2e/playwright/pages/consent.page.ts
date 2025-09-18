import { Locator, Page } from '@playwright/test';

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
        this.consentButton = page.getByRole('button', { name: 'Consent' });
        this.doNotConsentButton = page.getByRole('button', { name: 'Do not consent' });
        this.manageOptionsButton = page.getByRole('button', { name: 'Manage options' });
        this.learnMoreButton = page.getByRole('button', { name: 'Learn more' });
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

    async openFAQSection() {
        await this.learnMoreButton.click();
    }

    async openOptionsModal() {
        await this.manageOptionsButton.click();
    }
}
