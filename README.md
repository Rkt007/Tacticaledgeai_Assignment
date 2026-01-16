# GitHub Public Interface Testing Project

A comprehensive automated testing suite for GitHub's public interface using Playwright and Axios. This project includes both UI and API tests with comprehensive logging and reporting capabilities.

## Project Overview

This QA automation project provides complete test coverage for:
- **UI Tests**: Repository navigation, code viewing, and metadata verification
- **API Tests**: GitHub REST API endpoints validation
- **Logging**: Winston-based logging for all actions and assertions

there is no spoon

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Browser: Chromium, Firefox, or WebKit (installed automatically by Playwright)

## Setup Instructions

### 1. Clone or Download the Project

```bash
cd TacticalEdgeAI
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- `@playwright/test` - End-to-end testing framework
- `axios` - HTTP client for API testing
- `winston` - Logging library

### 3. Verify Installation

```bash
npx playwright --version
```

## Project Structure

```
TacticalEdgeAI/
├── tests/
│   ├── test_repository_ui.spec.js      # UI tests for repository pages
│   ├── test_repository_api.spec.js     # API tests for GitHub REST API
│   ├── test_search.spec.js             # Search functionality tests
│   └── logger.js                       # Winston logger configuration
├── logs/
│   └── tests.log                       # Test execution logs
├── playwright.config.js                 # Playwright configuration
├── package.json                         # Project dependencies
├── .gitignore                           # Git ignore rules
├── README.md                            # This file
└── playwright-report/                  # HTML test reports (generated)
```

## Running Tests

### Run All Tests

```bash
npm test
```

### Run UI Tests Only

```bash
npm run test:ui
```

### Run API Tests Only

```bash
npm run test:api
```

### Run Tests in Headed Mode

```bash
npm run test:headed
```

### Run Tests in Debug Mode

```bash
npm run test:debug
```

### View HTML Test Report

After running tests, view the HTML report:

```bash
npm run report
```

This will open the Playwright HTML report in your default browser showing:
- Test results for each browser
- Screenshots of failures
- Video recordings of test runs
- Test execution times

## Test Coverage

### UI Tests (test_repository_ui.spec.js)

Tests the VSCode repository at: https://github.com/microsoft/vscode

1. **Repository Page Loads**
   - Verifies repository name displays "vscode"
   - Confirms owner is "microsoft"
   - Checks stars count is visible and greater than 100k
   - Validates fork count is visible
   - Confirms README markdown is rendered

2. **Code Navigation**
   - Navigates to src folder
   - Verifies URL contains "src"
   - Confirms breadcrumb shows "src"
   - Opens a .ts file
   - Validates code is visible with line numbers
   - Checks syntax highlighting is present

3. **Repository Metadata**
   - Verifies About section is visible
   - Confirms License info is visible
   - Validates Topics/tags are visible

### API Tests (test_repository_api.spec.js)

Tests GitHub REST API: https://api.github.com

1. **Get Repository (facebook/react)**
   - Status code 200
   - Name equals "react"
   - Owner login equals "facebook"
   - Stargazers count greater than 100,000
   - Not a private repository

2. **Get Repository Contents**
   - Status code 200
   - Response is an array
   - Contains README.md
   - Contains package.json

3. **Non-existent Repository**
   - Status code 404
   - Error message contains "Not Found"

4. **API Rate Limiting Headers**
   - X-RateLimit-Limit header exists
   - X-RateLimit-Remaining header exists

### Search Tests (test_search.spec.js)

Tests GitHub search functionality:

1. **Repository Search**
   - Search for repositories by keyword
   - Verify results display
   - Validate result links are clickable

2. **User Search**
   - Search for users
   - Verify profile links work

## Logging

All test actions and assertions are logged using Winston:

### Log Levels
- **INFO**: Test steps, navigations, API calls
- **ERROR**: Test failures, assertion errors
- **WARN**: Warnings during test execution

### Log Output
- **Console**: Real-time test execution logs
- **File**: `logs/tests.log` - Persistent test logs with timestamps

### Log Format

```
2024-01-16 10:30:45 [INFO] [test_repository_ui] Navigating to https://github.com/microsoft/vscode
2024-01-16 10:30:50 [INFO] [test_repository_ui] Repository name verified: vscode
2024-01-16 10:30:52 [INFO] [test_repository_ui] Star count assertion passed: 200000 > 100000
```

## Browser Configuration

### Playwright Settings

The project is configured with:
- **headless**: `false` - Browser runs in visible mode
- **slowMo**: `500` - 500ms slowdown between actions for visibility
- **Browsers**: Chromium, Firefox, WebKit
- **Screenshots**: Captured on failure
- **Videos**: Recorded on failure
- **Tracing**: Enabled on first retry

## Test Features

### Best Practices Implemented

✅ **Locator-based selectors** - Using Playwright's recommended locators
✅ **Expect assertions** - Using Playwright's expect for reliable assertions
✅ **No custom waits** - Leveraging Playwright's auto-waiting
✅ **Independent tests** - Each test can run in any order
✅ **Comprehensive logging** - All actions and assertions logged
✅ **Error screenshots** - Visual debugging of failures
✅ **Test reports** - HTML reports with execution details

## Troubleshooting

### Tests Won't Start

1. Verify Node.js is installed:
   ```bash
   node --version
   npm --version
   ```

2. Reinstall dependencies:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

### Slow Test Execution

- The `slowMo: 500` setting adds 500ms delay between actions
- For faster execution, modify `playwright.config.js` and set `slowMo: 0`

### API Rate Limiting

- GitHub API has rate limits (60 requests/hour for unauthenticated)
- Add GitHub token to requests if hitting rate limits:
  ```javascript
  headers: { Authorization: `token YOUR_GITHUB_TOKEN` }
  ```

### Log Files Not Generating

- Verify `logs/` directory exists
- Check write permissions on the logs directory
- Ensure Winston logger is initialized before tests run

## CI/CD Integration

### Run Tests in CI Environment

```bash
npm test
```

The project automatically adjusts for CI:
- Retries: 2 attempts
- Workers: 1 (sequential execution)
- Reporting: JSON output for CI systems

## Performance Metrics

- Average test execution time: ~30 seconds per test
- Browser startup time: ~5 seconds
- Total suite runtime: ~2-3 minutes (with video/screenshot recording)

## Maintenance

### Updating Dependencies

```bash
npm update
```

### Updating Playwright

```bash
npm install @playwright/test@latest
npx playwright install
```

## Support and Documentation

- [Playwright Documentation](https://playwright.dev/)
- [Axios Documentation](https://axios-http.com/)
- [Winston Logger Documentation](https://github.com/winstonjs/winston)
- [GitHub API Documentation](https://docs.github.com/en/rest)

## License

ISC

## Author

QA Automation Engineer

---

**Last Updated**: January 16, 2026
