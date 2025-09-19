import http from 'k6/http';
import { sleep } from 'k6';
import { check } from 'k6';
import {
    smokeTestOptions,
    loadTestOptions,
    spikeTestOptions,
    stressTestOptions,
    soakTestOptions
} from "./options.js";

// Get test type from environment variable, default to smoke
const testType = __ENV.TEST_TYPE || 'smoke';

// Map test types to options
const testOptions = {
    'smoke': smokeTestOptions,
    'load': loadTestOptions,
    'spike': spikeTestOptions,
    'stress': stressTestOptions,
    'soak': soakTestOptions
};

// Use the selected test configuration
export const options = testOptions[testType] || smokeTestOptions;

export default function () {
    // Get base URL from environment variable or use default
    const baseUrl = __ENV.BASE_URL || 'https://helloacm.com';

    let res = http.get(`${baseUrl}/api/unix-timestamp-converter/?cached&s=2016-01-01%202:3:22`);
    check(res, { 'response status is 200': (r) => r.status === 200});

    sleep(1);
}