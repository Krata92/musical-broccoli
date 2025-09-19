# K6 Performance Testing

This directory contains k6 performance tests for load testing, stress testing, and performance monitoring.

## Quick Start (Copy/Paste Commands)

### 1. Install k6
Follow the installation guide: https://grafana.com/docs/k6/latest/set-up/install-k6/

### 2. Navigate to k6 directory
```bash
cd tests/perf/k6
```

### 3. Run basic smoke test
```bash
k6 run tests/smoke.test.js
```

### 4. Run unix-timestamp-converter smoke test
```bash
k6 run tests/unix-timestamp-converter.get.test.js
```

### 5. Run unix-timestamp-converter with desired test type
```bash
# Load test
k6 run -e TEST_TYPE=load tests/unix-timestamp-converter.get.test.js

# Stress test
k6 run -e TEST_TYPE=stress tests/unix-timestamp-converter.get.test.js

# Spike test
k6 run -e TEST_TYPE=spike tests/unix-timestamp-converter.get.test.js

# Soak test
k6 run -e TEST_TYPE=soak tests/unix-timestamp-converter.get.test.js
```

### 6. Run with custom target URL
```bash
k6 run -e BASE_URL=https://your-app.com tests/unix-timestamp-converter.get.test.js
```

## Test Types Available

### 🔍 Smoke Test
- **Purpose**: Quick functionality verification
- **Load**: 1 user for 1 minute
- **Usage**: `k6 run tests/unix-timestamp-converter.get.test.js`

### 📈 Load Test
- **Purpose**: Simulate realistic user traffic patterns
- **Load**: Ramps up from 1→60→100→60→0 users over 38 minutes
- **Peak**: 100 concurrent users
- **Usage**: Import `loadTestOptions` from `options.js`

### 🚀 Spike Test
- **Purpose**: Test system behavior under sudden traffic spikes
- **Load**: Gradually increases from 100→400 users with spikes
- **Duration**: ~30 minutes with multiple load levels
- **Usage**: Import `spikeTestOptions` from `options.js`

### 💪 Stress Test
- **Purpose**: Find breaking points and test system limits
- **Load**: Quick spike to 1400 users
- **Duration**: ~8 minutes with extreme load
- **Usage**: Import `stressTestOptions` from `options.js`

### 🕐 Soak Test
- **Purpose**: Test system stability over extended periods
- **Load**: 400 users for ~4 hours
- **Duration**: 4 hours continuous load
- **Usage**: Import `soakTestOptions` from `options.js`

## Performance Thresholds

All tests include performance thresholds:
- **Response Time**: 99% of requests must complete under 1.5 seconds
- **Error Rate**: Monitored automatically by k6

## File Structure

```
k6/
├── README.md           # This file
├── tests/
│   ├── options.js      # Test configuration presets
│   └── unix-timestamp-converter.get.test.js   # Basic smoke test
```

## Configuration Options

### Available Test Options
The `options.js` file exports several pre-configured test scenarios:

- `smokeTestOptions` - Basic functionality test
- `loadTestOptions` - Realistic load simulation  
- `spikeTestOptions` - Sudden traffic spike testing
- `stressTestOptions` - Breaking point analysis
- `soakTestOptions` - Long-term stability testing

### Using Different Test Configurations

Create a new test file or modify existing ones:

```javascript
import { loadTestOptions } from './options.js';
import http from 'k6/http';

export const options = loadTestOptions;

export default function() {
    http.get('https://your-target-url.com');
}
```

## Environment Variables

You can customize tests using environment variables:

```bash
# Custom target URL
k6 run -e BASE_URL=https://staging.example.com tests/unix-timestamp-converter.get.test.js

# Custom test duration
k6 run -e DURATION=5m tests/unix-timestamp-converter.get.test.js

# Custom virtual users
k6 run -e VUS=10 tests/unix-timestamp-converter.get.test.js
```

## Advanced Usage

### Output to File
```bash
k6 run --out json=results.json tests/unix-timestamp-converter.get.test.js
```

### Detailed Metrics
```bash
k6 run --verbose tests/unix-timestamp-converter.get.test.js
```

### Custom Thresholds
```bash
k6 run --threshold http_req_duration=p(95)<500 tests/unix-timestamp-converter.get.test.js
```

## Common Commands Reference

| Command | Purpose |
|---------|---------|
| `k6 run tests/unix-timestamp-converter.get.test.js` | Basic smoke test |
| `k6 run --vus 10 --duration 30s tests/unix-timestamp-converter.get.test.js` | Custom load |
| `k6 run --out json=results.json tests/unix-timestamp-converter.get.test.js` | Save results to JSON |
| `k6 run --summary-trend-stats="min,avg,med,max,p(95),p(99)" tests/unix-timestamp-converter.get.test.js` | Detailed stats |

## Interpreting Results

### Key Metrics to Monitor

- **http_req_duration**: Response time percentiles
- **http_req_failed**: Error rate percentage  
- **http_reqs**: Total requests per second
- **vus**: Virtual users (concurrent)
- **iterations**: Completed test iterations

### Sample Output
```
✓ 'p(99)<1500' p(99)=385.64ms    # 99% of requests under 1.5s
http_req_duration: avg=246.69ms  # Average response time
http_req_failed: 0.00%           # No failed requests
http_reqs: 48 (0.792583/s)       # 48 total requests, ~0.8 RPS
```

### Getting Help

- [K6 Documentation](https://k6.io/docs/)
- [K6 Examples](https://k6.io/docs/examples/)
- [Performance Testing Best Practices](https://k6.io/docs/testing-guides/)

## Next Steps

* Infrastructure Planning**: Determine where k6 will be executed
   - **Kubernetes**: Deploy k6 as Jobs or CronJobs for scalable testing
   - **Virtual Machines**: Set up dedicated test runners for consistent performance
   - **CI/CD Runners**: Integrate with existing pipeline infrastructure
   - **Cloud Services**: Consider managed k6 solutions (k6 Cloud, AWS/GCP/Azure)
* Metrics Collection & Monitoring**: Set up observability stack
   - **Elasticsearch**: Store and index performance test results
   - **Grafana**: Create dashboards for real-time performance monitoring
   - **InfluxDB**: Time-series database for k6 metrics storage
   - **Prometheus**: Metrics collection and alerting integration
* Test Environment**: Provide dedicated testing infrastructure
   - **Rate Limit Free Environment**: Set up test instances without API rate limiting
   - **Isolated Testing**: Ensure test traffic doesn't impact production
   - **Data Management**: Create test data sets and cleanup procedures
   - **Network Configuration**: Optimize network paths for realistic testing
* Combine with Chaos Engineering**: Enhance resilience testing
   - **Simulate Failures**: Introduce controlled failures during load tests
   - **Monitor Recovery**: Observe system behavior under stress and recovery
   - **Integrate Tools**: Use tools like Gremlin or Chaos Monkey alongside k6