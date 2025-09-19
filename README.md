# Musical Broccoli - QA Automation Test Suite

## 🎯 Assignment Overview

This repository contains a complete test automation suite for the [Unix Timestamp Converter API](https://helloacm.com/tools/unix-timestamp-converter/), built as a demonstration of QA automation engineering best practices for a mission-critical production service.

## 🚀 What's Included

### ✅ API-Level Automated Tests
- **Framework**: Playwright with TypeScript
- **Coverage**: Comprehensive positive, negative, and edge case testing
- **Architecture**: Clean, maintainable HTTP API abstractions
- **Test Cases**: 20+ scenarios covering valid timestamps, invalid inputs, boundary conditions

### 🎭 UI E2E Automation  
- **Framework**: Playwright with Page Object Model (POM)
- **UI Implementation**: Tests against the actual web interface at helloacm.com
- **Features**: Visual regression testing, cross-browser compatibility
- **Coverage**: Complete user workflows for timestamp conversion operations

### ⚡ Performance Testing
- **Framework**: k6 performance testing
- **Test Types**: Smoke, Load, Stress, Spike, and Soak tests
- **Metrics**: Response time, throughput, error rates, concurrent user handling
- **Scalability**: Configurable load patterns and test scenarios

## 🏗️ Project Structure

```
musical-broccoli/
├── README.md                           # This file
└── tests/
    ├── e2e/
    │   └── playwright/                 # Playwright E2E & API Tests
    │       ├── README.md               # Detailed Playwright documentation
    │       ├── Dockerfile              # Containerized test execution
    │       ├── Makefile               # Simple test execution commands
    │       ├── playwright.config.ts   # Test configuration
    │       ├── http/api/              # API abstraction layer
    │       ├── pages/                 # Page Object Model classes
    │       ├── tests/
    │       │   ├── api/               # API test suite
    │       │   └── ui/                # UI E2E test suite
    │       └── test-data/             # Test data and factories
    └── perf/
        └── k6/                        # k6 Performance Tests
            ├── README.md              # Detailed k6 documentation  
            └── tests/                 # Performance test scenarios
```

## 🚀 Quick Start

### Prerequisites
- Docker (recommended) OR Node.js 18+ and k6 installed locally
- Git for cloning the repository

### Clone Repository
```bash
git clone https://github.com/your-username/musical-broccoli.git
cd musical-broccoli
```

### Run All Tests (Docker - Recommended)

#### API Tests
```bash
cd tests/e2e/playwright
make pw-run-api
```

#### UI E2E Tests  
```bash
cd tests/e2e/playwright
make pw-run-ui
```

#### Performance Tests
```bash
cd tests/perf/k6
k6 run tests/smoke.test.js
k6 run -e TEST_TYPE=load tests/unix-timestamp-converter.get.test.js
```

## 📊 Strategy & Improvements

- **Error Handling**: The API returns HTTP 200 even for invalid inputs, which is not a best practice. Ideally, it should return appropriate 4xx status codes for client errors.
- **Input Sanitization**: The API should implement stricter input sanitization to prevent XSS and injection attacks.
- **Bug**: 2016-02-30 12:00:00 is accepted as valid input, which is incorrect.
- **Testing trophy/pyramid**: Emphasize unit/integration tests to cover business logic. E2E tests for critical paths (customers perspective).

**People love debating what percentage of which type of tests to write, but it's a distraction. Nearly zero teams write expressive tests that establish clear boundaries, run quickly & reliably, and only fail for useful reasons. Focus on that instead.**

-- Justin Searls
https://martinfowler.com/articles/2021-test-shapes.html


- **Contract Testing**: Implement contract tests to ensure API stability across versions.
- **CI/CD Integration**: Integrate tests into CI/CD pipelines for automated execution on code changes. Part of deployment process. (need to be fast and reliable!)
- **Performace testing**: Suggested demo is very basic. Real world scenarios should be more complex. More metrics should be collected (CPU, memory, DB response times, etc.) to identify bottlenecks.
- **OpenAPI Specification**: Complete API documentation
- **Environment Management**: Consistent test data and state. Environment without rate limiting

### Observability Improvements
- **Health Endpoints**: `/health` and `/metrics` endpoints
- **Request Tracing**: Distributed tracing for debugging
- **Performance Monitoring**: Real-time metrics collection
- **Alerting System**: Proactive issue detection

## 📚 Documentation

- **[Playwright E2E Tests](tests/e2e/playwright/README.md)** - Comprehensive UI and API testing guide
- **[k6 Performance Tests](tests/perf/k6/README.md)** - Complete performance testing documentation

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎉 Acknowledgments

- **Unix Timestamp Converter API** by helloacm.com
- **Playwright Team** for excellent testing framework
- **k6 Team** for powerful performance testing tools
- **Claude AI** for assistance in drafting this documentation and repetitive tasks

---

**Thanks for the assigment, it was fun**
