import { expect, type Locator, type Page } from '@playwright/test';
// @ts-ignore
import dayjs from 'dayjs';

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

    async timeDisplayIsVisible() {
        await expect(this.currentTimestamp).toBeVisible();
        await expect(this.currentDateString).toBeVisible();
    }

    async convertTimestampToDateIsVisible() {
        await expect(this.timestampInput).toBeVisible();
        await expect(this.timestampToDateButton).toBeVisible();
        await expect(this.timestampResultDateString).toBeVisible();
    }

    async convertDateToTimestampIsVisible() {
        await expect(this.dateStringInput).toBeVisible();
        await expect(this.dateToTimestampButton).toBeVisible();
        await expect(this.dateResultTimestamp).toBeVisible();
    }

    async verifyTimestampDisplay() {
        const currentTimestampText = await this.currentTimestamp.textContent();
        const parsedDate = dayjs(currentTimestampText, 'YYYY-MM-DD HH:mm:ss');

        expect(parsedDate.isValid()).toBe(true);
    }

    async verifyCurrentDateDisplay() {
        const currentDateStringText = await this.currentDateString.textContent();
        const parsedDate = dayjs(currentDateStringText, 'YYYY-MM-DD HH:mm:ss');
        const now = dayjs();
        const diff = now.diff(parsedDate, 'minute');

        expect(parsedDate.isValid()).toBe(true);
        expect(diff).toBeLessThan(2);
    }

    async fillTimestampInput(timestamp: string | number) {
        await expect(this.timestampInput).toBeVisible();
        await this.timestampInput.fill('');
        await this.timestampInput.fill(timestamp.toString());
    }

    async convertTimestampToDate() {
        await this.timestampToDateButton.click();
        await expect(this.timestampResultDateString).toBeVisible();
    }

    async verifyConvertedDate(expectedDateString?: string) {
        const resultDate = await this.timestampResultDateString.inputValue();
        const parsedDate = dayjs(resultDate, 'YYYY-MM-DD HH:mm:ss');

        expect(parsedDate.isValid()).toBe(true);
        if (expectedDateString) {
            expect(resultDate).toBe(expectedDateString);
        } else {
            const now = dayjs();
            const diff = now.diff(parsedDate, 'minute');
            expect(diff).toBeLessThan(2);
        }
    }

    async verifyInvalidConvertedDate() {
        const resultDate = await this.timestampResultDateString.inputValue();
        expect(resultDate).toBe('NaN-NaN-NaN NaN:NaN:NaN');
    }

    async fillDateStringInput(dateString: string) {
        await expect(this.dateStringInput).toBeVisible();
        await this.dateStringInput.fill('');
        await this.dateStringInput.fill(dateString);
    }

    async convertDateToTimestamp() {
        await this.dateToTimestampButton.click();
        await expect(this.dateResultTimestamp).toBeVisible();
    }

    async verifyConvertedTimestamp(expectedTimestamp?: string | number) {
        const resultTimestamp = await this.dateResultTimestamp.inputValue();
        const parsedDate = dayjs(resultTimestamp, 'YYYY-MM-DD HH:mm:ss');

        expect(parsedDate.isValid()).toBe(true);
        if (expectedTimestamp) {
            expect(resultTimestamp).toBe(expectedTimestamp.toString());
        }
    }

    async verifyInvalidConvertedTimestamp() {
        const resultTimestamp = await this.dateResultTimestamp.inputValue();
        expect(resultTimestamp).toBe('NaN');
    }
}
