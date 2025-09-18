import { type Locator, type Page } from '@playwright/test';

export class UnixTimestampConverterPage {
    readonly page: Page;

    readonly currentTimestamp: Locator;
    readonly currentDateString: Locator;
    readonly timestampInput: Locator;
    readonly timestampToDateButton: Locator;
    readonly timestampResultDateString: Locator;
    readonly dateStringInput: Locator;
    readonly dateToTimestampButton: Locator;
    readonly dateResultTimestamp: Locator;

    constructor(page: Page) {
        this.page = page;

        // Current time display
        this.currentTimestamp = page.locator('#cur_timestamp');
        this.currentDateString = page.locator('#cur_date');

        this.timestampInput = page.locator('#timestamp_1');
        this.timestampToDateButton = page.locator('input[type="button"][onclick*="gen(1)"]');
        this.timestampResultDateString = page.locator('#beijing_time_1');

        // Date string to timestamp section
        this.dateStringInput = page.locator('#beijing_time_2');
        this.dateToTimestampButton = page.locator('input[type="button"][onclick*="gen(2)"]');
        this.dateResultTimestamp = page.locator('#timestamp_2');
    }
}
