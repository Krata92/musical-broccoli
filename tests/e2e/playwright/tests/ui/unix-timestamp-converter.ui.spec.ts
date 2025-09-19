import { test } from '@playwright/test';
import { ConsentPage } from '../../pages/consent.page';
import { UnixTimestampConverterPage } from '../../pages/unixTimestampConverter.page';
// @ts-ignore
import dates from '../../test-data/dates.json';
// @ts-ignore
import timestamps from '../../test-data/timestamps.json';

test.beforeEach(async ({ page }) => {
    await test.step('Go to Unix Timestamp Converter page', async () => {
        await page.goto('/tools/unix-timestamp-converter/');
    });
    await test.step('Accept consent dialog', async () => {
        const consentPage = new ConsentPage(page);
        await consentPage.verifyConsentDialogIsVisible();
        await consentPage.handleConsent('consent');
    });
});

test.describe('Time display section', () => {
    test('Verify time display section', async ({ page }) => {
        const unixTimestampConverterPage = new UnixTimestampConverterPage(page);
        await test.step('Verify time display and conversion sections are visible', async () => {
            await unixTimestampConverterPage.timeDisplayIsVisible();
            await unixTimestampConverterPage.convertTimestampToDateIsVisible();
            await unixTimestampConverterPage.convertDateToTimestampIsVisible();
        });
        await test.step('Verify current timestamp display', async () => {
            await unixTimestampConverterPage.verifyTimestampDisplay();
        });
        await test.step('Verify current date display', async () => {
            await unixTimestampConverterPage.verifyCurrentDateDisplay();
        });
    });
});

test.describe('Timestamp -> Date', () => {
    test('Verify convert timestamp to date functionality, default', async ({ page }) => {
        const unixTimestampConverterPage = new UnixTimestampConverterPage(page);
        await test.step('Convert timestamp to date', async () => {
            await unixTimestampConverterPage.convertTimestampToDate();
        });
        await test.step('Verify converted date is correct', async () => {
            await unixTimestampConverterPage.verifyConvertedDate();
        });
    });

    test(`Verify convert timestamp to date functionality, ${timestamps.Integer}`, async ({ page }) => {
        const unixTimestampConverterPage = new UnixTimestampConverterPage(page);
        await test.step('Fill in timestamp to date conversion field', async () => {
            await unixTimestampConverterPage.fillTimestampInput(timestamps.Integer);
        });
        await test.step('Convert timestamp to date', async () => {
            await unixTimestampConverterPage.convertTimestampToDate();
        });
        await test.step('Verify converted date is correct', async () => {
            await unixTimestampConverterPage.verifyConvertedDate('2016-01-01 2:3:22');
        });
    });

    test(`Verify convert timestamp to date functionality, ${timestamps.invalid_string}`, async ({ page }) => {
        const unixTimestampConverterPage = new UnixTimestampConverterPage(page);
        await test.step('Fill in timestamp to date conversion field', async () => {
            await unixTimestampConverterPage.fillTimestampInput(timestamps.invalid_string);
        });
        await test.step('Convert timestamp to date', async () => {
            await unixTimestampConverterPage.convertTimestampToDate();
        });
        await test.step('Verify converted date is invalid', async () => {
            await unixTimestampConverterPage.verifyInvalidConvertedDate();
        });
    });
});

test.describe('Date -> Timestamp', () => {
    test('Verify convert date to timestamp functionality, default', async ({ page }) => {
        const unixTimestampConverterPage = new UnixTimestampConverterPage(page);
        await test.step('Convert date to timestamp', async () => {
            await unixTimestampConverterPage.convertDateToTimestamp();
        });
        await test.step('Verify converted timestamp is correct', async () => {
            await unixTimestampConverterPage.verifyConvertedTimestamp();
        });
    });

    test(`Verify convert date to timestamp functionality, ${dates['HH:MM:SS']}`, async ({ page }) => {
        const unixTimestampConverterPage = new UnixTimestampConverterPage(page);
        await test.step('Fill in date to timestamp conversion field', async () => {
            await unixTimestampConverterPage.fillDateStringInput('2016-01-01 02:03:22');
        });
        await test.step('Convert date to timestamp', async () => {
            await unixTimestampConverterPage.convertDateToTimestamp();
        });
        await test.step('Verify converted timestamp is correct', async () => {
            await unixTimestampConverterPage.verifyConvertedTimestamp(timestamps.Integer);
        });
    });

    test(`Verify convert date to timestamp functionality, ${dates.invalid_nonsense}`, async ({ page }) => {
        const unixTimestampConverterPage = new UnixTimestampConverterPage(page);
        await test.step('Fill in date to timestamp conversion field', async () => {
            await unixTimestampConverterPage.fillDateStringInput(dates.invalid_nonsense);
        });
        await test.step('Convert date to timestamp', async () => {
            await unixTimestampConverterPage.convertDateToTimestamp();
        });
        await test.step('Verify converted timestamp is invalid', async () => {
            await unixTimestampConverterPage.verifyInvalidConvertedTimestamp();
        });
    });
});

test.describe('Documentation section', () => {
    // ToDo: Combination of visual tests and text checks
})
