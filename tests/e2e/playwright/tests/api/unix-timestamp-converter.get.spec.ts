import { test, expect } from '@playwright/test';
import { createRandomDateTime } from '../../test-data/datafactory/date';
import { getUnixTimestampConverter } from '../../http/api/unix-timestamp-converter';
// @ts-ignore
import dates from '../../test-data/dates.json';
// @ts-ignore
import timestamps from '../../test-data/timestamps.json';

test.beforeEach(async ({ page }) => {
    await page.waitForTimeout(5000);
});
test.describe('Positive, Date -> TimeStamp', () => {
    test(
        `Convert From Date String ${dates['HH:MM:SS']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@HH:MM:SS']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['HH:MM:SS']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451613802);
        }
    );

    test(
        `Convert From Date String ${dates['h:i A']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@h:i A']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['h:i A']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451645460);
        }
    );

    test(
        `Convert From Date String ${dates['h:i a']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@h:i a']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['h:i a']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451645460);
        }
    );

    test(
        `Convert From Date String ${dates['h:i:s A']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@h:i:s A']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['h:i:s A']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451645464);
        }
    );

    test(
        `Convert From Date String ${dates['h:i:s a']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@h:i:s a']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['h:i:s a']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451645464);
        }
    );

    test(
        `Convert From Date String ${dates['H:i']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@H:i']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['H:i']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451645460);
        }
    );

    test(
        `Convert From Date String ${dates['H:i:s']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@H:i:s']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['H:i:s']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451645464);
        }
    );

    test(
        `Convert From Date String ${dates['Y-m-d']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@Y-m-d']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['Y-m-d']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451606400);
        }
    );

    test(
        `Convert From Date String ${dates['Y-m']} to Unix TimeStamp`,
        {
            tag: ['@Positive', '@Y-m']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates['Y-m']);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(1451606400);
        }
    );
});
test.describe('Positive, TimeStamp -> Date', () => {
    test(
        `Convert From Unix TimeStamp ${timestamps.Integer} (Integer) to Date String`,
        {
            tag: ['@Positive', '@Ruby', '@Shell', '@JavaScript', '@MySQL', '@SQLite', '@Erlang', '@PHP', '@Go', '@Java']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.Integer);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual('2016-01-01 02:03:22');
        }
    );

    test(
        `Convert From Unix TimeStamp ${timestamps.Float} (Float) to Date String`,
        {
            tag: ['@Positive', '@Objective-C', '@Swift', '@Python']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.Float);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual('2016-01-01 02:03:22');
        }
    );

    test(
        `Convert From Unix TimeStamp ${timestamps.zero} (zero) to Date String`,
        {
            tag: ['@Positive', '@timestamp_zero']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.zero);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual('1970-01-01 12:00:00');
        }
    );

    test(
        `Convert From Unix TimeStamp ${timestamps.future} (far future) to Date String`,
        {
            tag: ['@Positive', '@timestamp_future']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.future);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual('318857-05-20 05:46:39');
        }
    );

    test(
        `Convert From Unix TimeStamp ${timestamps.negative} (negative) to Date String`,
        {
            tag: ['@Positive', '@timestamp_negative']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.negative);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual('1924-01-01 09:56:38');
        }
    );
});
test.describe('Fuzzing', () => {
    test(
        'Convert From Date String to Unix TimeStamp',
        {
            tag: ['@Fuzzing']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, createRandomDateTime());

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).not.toBe('');
        }
    );
});
test.describe('Negative, Date -> TimeStamp', () => {
    test(
        `Convert From Invalid Date ${dates.invalid_empty} (empty) to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_empty']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_empty);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date "${dates.invalid_nonsense}" to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_nonsense']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_nonsense);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date ${dates.invalid_format} (wrong format) to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_format']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_format);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date ${dates.invalid_month} (invalid month) to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_month']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_month);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test.skip(
        `Convert From Invalid Date ${dates.invalid_day} (invalid day) to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_day']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_day);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date ${dates.invalid_hour} (invalid hour) to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_hour']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_hour);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date ${dates.invalid_minute} (invalid minute) to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_minute']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_minute);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date ${dates.invalid_second} (invalid second) to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_second']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_second);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date "${dates.invalid_mixed}" to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_mixed']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_mixed);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date "${dates.invalid_symbols}" to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_symbols']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_symbols);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid Date "${dates.invalid_spaces}" to Unix TimeStamp`,
        {
            tag: ['@Negative', '@invalid_spaces']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, dates.invalid_spaces);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );
});
test.describe('Negative, TimeStamp -> Date', () => {
    test(
        `Convert From Invalid TimeStamp "${timestamps.invalid_string}" to Date String`,
        {
            tag: ['@Negative', '@invalid_timestamp_string']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.invalid_string);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid TimeStamp "${timestamps.invalid_float_string}" to Date String`,
        {
            tag: ['@Negative', '@invalid_timestamp_float_string']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.invalid_float_string);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid TimeStamp "${timestamps.invalid_symbols}" to Date String`,
        {
            tag: ['@Negative', '@invalid_timestamp_symbols']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.invalid_symbols);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid TimeStamp "${timestamps.invalid_decimal}" to Date String`,
        {
            tag: ['@Negative', '@invalid_timestamp_decimal']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.invalid_decimal);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid TimeStamp "${timestamps.invalid_mixed}" to Date String`,
        {
            tag: ['@Negative', '@invalid_timestamp_mixed']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.invalid_mixed);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid TimeStamp "${timestamps.invalid_spaces}" to Date String`,
        {
            tag: ['@Negative', '@invalid_timestamp_spaces']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.invalid_spaces);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );

    test(
        `Convert From Invalid TimeStamp ${timestamps.invalid_boolean} (boolean) to Date String`,
        {
            tag: ['@Negative', '@invalid_timestamp_boolean']
        },
        async ({ request }) => {
            const apiResponse = await getUnixTimestampConverter(request, timestamps.invalid_boolean);

            expect(apiResponse.status()).toBe(200);
            expect(await apiResponse.json()).toEqual(false);
        }
    );
});
