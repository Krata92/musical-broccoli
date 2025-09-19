# Playwright E2E Testing

This directory contains Playwright end-to-end tests for both UI and API testing with visual regression capabilities.

## General Principles

- **Be stable. Be fast. Be stable.**
- Limit test execution time to **under 1 minute** per test (repeatable and CI-safe).
- Follow the **AAA pattern** (Arrange → Act → Assert).
- **Readable code** is prioritized—optimize for clarity.
- Write **DAMP code** (Descriptive And Meaningful Phrases).

## Quick Start (Make Commands)

### Run All Tests
```bash
make pw-run-all
```

### Run Specific Test Types
```bash
# API tests only
make pw-run-api

# UI tests only  
make pw-run-ui

# Flakiness testing (10 iterations)
make pw-run-flakiness

# Open interactive shell
make pw-open

# Format code
make prettier
```

## Project Structure

```
playwright/
├── README.md                    # This documentation
├── Dockerfile                   # Docker container for testing
├── Makefile                     # Make commands for easy execution
├── package.json                 # Dependencies and scripts
├── playwright.config.ts         # Playwright configuration
├── 
├── http/                        # API abstraction layer
│   └── api/
│       └── unix-timestamp-converter.ts # API interaction functions
├── 
├── pages/                       # Page Object Model (POM)
│   ├── consent.page.ts          # Consent dialog page object
│   └── unixTimestampConverter.page.ts   # Main app page object
├── 
├── test-data/                   # Test data and factories
│   ├── dates.json               # Date test data
│   ├── timestamps.json          # Timestamp test data
│   └── datafactory/             # Data generation utilities
├── 
├── tests/                       # Test files
│   ├── api/                     # API test suite
│   │   └── unix-timestamp-converter.get.spec.ts
│   └── ui/                      # UI test suite
│       ├── consent-dialog.ui.spec.ts
│       ├── consent-dialog.ui.spec.ts-snapshots/  # Visual snapshots
│       └── unix-timestamp-converter.ui.spec.ts
├── 
├── test-results/                # Generated test results
├── playwright-report/           # HTML test reports
└── trace/                       # Execution traces
```

## Configuration

### Environment Variables
```bash
# Base URL for testing
export URL=https://your-app.com

# CI environment detection
export CI=true
```

## Page Object Model (POM) for UI Tests

### UnixTimestampConverter Page Object
```typescript
// pages/unixTimestampConverter.page.ts
export class UnixTimestampConverterPage {
    // Locators
    readonly currentTimestamp: Locator;
    readonly timestampInput: Locator;
    readonly dateStringInput: Locator;
    
    // Actions
    async fillTimestampInput(timestamp: string | number)
    async convertTimestampToDate()
    
    // Validations
    async timeDisplayIsVisible()
    async verifyTimestampDisplay()
    async verifyConvertedDate(expectedDateString?: string)
}
```

### Key POM Benefits
- **Reusable Components**: Shared page actions across tests
- **Maintainable Selectors**: Centralized element location
- **Type Safety**: TypeScript interfaces for better development experience

### What to Avoid in Page Objects

- Test steps (the sequence of actions) do not belong in page objects. Put them in test scripts.
- Avoid fixed logic like `LoginPage.logIn()` with hardcoded credentials.
- Prefer parameterized methods

### Usage Example
```typescript
import { UnixTimestampConverterPage } from '../pages/unixTimestampConverter.page';

test('convert timestamp', async ({ page }) => {
    const converterPage = new UnixTimestampConverterPage(page);
    
    await converterPage.fillTimestampInput('1451613802');
    await converterPage.convertTimestampToDate();
    await converterPage.verifyConvertedDate('2016-01-01 02:03:22');
});
```

## Visual Testing

### Visual Regression Tests
Visual tests capture screenshots and compare them against baseline images to detect UI changes.

### Visual Test Features
- **Snapshot Storage**: Images stored in `*-snapshots/` directories
- **Cross-Platform**: Separate snapshots per OS/browser
- **Automatic Updates**: `--update-snapshots` flag to update baselines
- **Threshold Configuration**: Configurable pixel difference tolerance

### Managing Visual Tests
```bash
# Update all visual baselines
make pw-update-snapshots
```

## API Tests Abstraction

### HTTP Abstraction Layer
The `http/` directory provides a clean abstraction for API interactions:

```typescript
// http/api/unix-timestamp-converter.ts
export async function getUnixTimestampConverter(
    request: APIRequestContext,
    parameter: string | number,
    cached: boolean = true
): Promise<APIResponse> {
    // Abstracted API call logic
}
```

### API Testing Benefits
- **Reusable Functions**: Shared API calls across tests
- **Parameter Validation**: Type-safe API parameters
- **Response Handling**: Consistent response processing
- **Environment Flexibility**: Easy URL/endpoint switching

### API Test Example
```typescript
import { getUnixTimestampConverter } from '../../http/api/unix-timestamp-converter';

test('API timestamp conversion', async ({ request }) => {
    const response = await getUnixTimestampConverter(request, '1451613802');
    
    expect(response.ok()).toBeTruthy();
    const data = await response.json();
    expect(data.result).toContain('2016-01-01');
});
```

## Fuzzing POC

### Fuzz Testing benefits
- **Robustness**: Identify edge cases and unexpected inputs
- **Automated Input Generation**: Randomized test data
- **Error Detection**: Catch crashes and unhandled exceptions


## Docker Integration

### Dockerfile Features
- **Playwright Dependencies**: Pre-installed browsers and dependencies
- **Volume Mounting**: Live code changes during development
- **Network Access**: Host network for local testing
- **IPC Sharing**: Shared memory for browser processes

### Container Benefits
- **Consistent Environment**: Same testing environment across machines
- **CI/CD Ready**: Docker-based pipeline execution
- **Isolation**: Clean test environment for each run
- **Browser Management**: Automated browser installation

## TODOs & Improvements

### 🔧 Technical TODOs
- [ ] **Add API response validation schemas** - JSON schema validation for API responses
- [ ] **CI/CD integration** - Pipeline setup for automated test runs. Part of deployment process

### 🚀 Feature TODOs  
- [ ] **Cross-browser testing** - Add Firefox, Safari, Edge configurations

### 📊 Monitoring TODOs
- [ ] **Test metrics dashboard** - Grafana dashboard for test execution metrics
- [ ] **Flaky test detection** - Automated identification of unreliable tests
- [ ] **Test coverage reporting** - Integration with code coverage tools
- [ ] **Historical trend analysis** - Test execution time and success rate trends


## Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Page Object Model Best Practices](https://playwright.dev/docs/pom)
- [Visual Testing Guide](https://playwright.dev/docs/screenshots)
- [API Testing with Playwright](https://playwright.dev/docs/api-testing)
- [Docker Integration](https://playwright.dev/docs/docker)
