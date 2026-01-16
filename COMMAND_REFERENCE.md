# 🎯 GitHub Public Interface Testing - Command Reference

## Quick Command Guide

### Prerequisites Installation
```bash
# Navigate to project folder
cd c:\Users\Saloni Tiwari\OneDrive\Desktop\TacticalEdgeAI

# Install all dependencies (Run this FIRST)
npm install
```

---

## Test Execution Commands

### Run All Tests
```bash
npm test
```
Runs all test suites (UI, API, and Search) with configured browsers.

### Run UI Tests Only
```bash
npm run test:ui
```
Executes only UI tests (test_repository_ui.spec.js and test_search.spec.js)

### Run API Tests Only
```bash
npm run test:api
```
Executes only API tests (test_repository_api.spec.js)

### Run All Tests Again
```bash
npm run test:all
```
Equivalent to `npm test`

---

## Debug & View Commands

### Run Tests in Headed Mode (Browser Visible)
```bash
npm run test:headed
```
Tests run with visible browser window, 500ms slowdown between actions.

### Run Tests with Debug Mode
```bash
npm run test:debug
```
Opens Playwright Inspector for step-by-step debugging.

### View Test Report
```bash
npm run report
```
Opens the HTML test report in your default browser.

---

## Advanced Playwright Commands

### Install Playwright Browsers (if needed)
```bash
npx playwright install
```

### Install with System Dependencies
```bash
npx playwright install --with-deps
```

### Run Tests in Specific Browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run Specific Test File
```bash
npx playwright test tests/test_repository_ui.spec.js
```

### Run Specific Test by Name
```bash
npx playwright test -g "Repository page loads"
```

### Run with Verbose Output
```bash
npx playwright test --verbose
```

### Update Snapshots
```bash
npx playwright test --update-snapshots
```

---

## Troubleshooting Commands

### Clear Playwright Cache
```bash
rm -r %APPDATA%\playwright (Windows)
```

### Reinstall Dependencies
```bash
rmdir /s /q node_modules
del package-lock.json
npm install
```

### Check Node Version
```bash
node --version
npm --version
```

### Check Playwright Installation
```bash
npx playwright --version
```

### List All Available Tests
```bash
npx playwright test --list
```

---

## File Locations

### Test Files
```
tests/test_repository_ui.spec.js    - UI tests
tests/test_repository_api.spec.js   - API tests
tests/test_search.spec.js           - Search tests
tests/logger.js                     - Logger configuration
```

### Configuration Files
```
playwright.config.js                - Playwright configuration
package.json                        - Dependencies and scripts
.gitignore                          - Git ignore rules
```

### Documentation
```
README.md                           - Main documentation (includes "there is no spoon")
SETUP_GUIDE.md                      - Quick start guide
DELIVERY_SUMMARY.md                 - Comprehensive delivery summary
COMMAND_REFERENCE.md                - This file
```

### Log Files (Generated After Tests)
```
logs/tests.log                      - All test logs
logs/errors.log                     - Error logs only
```

### Report Files (Generated After Tests)
```
playwright-report/                 - HTML report directory
test-results/                       - JSON test results
test-results/results.json           - Test results in JSON format
```

---

## Test URLs

### UI Test Target
```
https://github.com/microsoft/vscode
```

### API Test Base URL
```
https://api.github.com
```

### API Endpoints Tested
```
GET /repos/facebook/react
GET /repos/facebook/react/contents
GET /repos/microsoft/vscode
GET /repos/microsoft/nonexistent-repo-12345 (404 test)
GET /repos/torvalds/linux
```

---

## Log Viewing Commands

### View Latest Log Entries (Windows PowerShell)
```bash
Get-Content logs/tests.log -Tail 20
```

### View Latest Error Entries (Windows PowerShell)
```bash
Get-Content logs/errors.log -Tail 10
```

### Search Logs for Specific Test (Windows PowerShell)
```bash
Select-String "test_repository_ui" logs/tests.log
```

### View All Logs (Windows PowerShell)
```bash
Get-Content logs/tests.log | Out-Host
```

---

## Environment Variables

### Set CI Mode
```bash
set CI=true (Windows)
$env:CI = "true" (PowerShell)
```

### Run with Custom Timeout
```bash
set PWDEBUG=1 (Windows)
$env:PWDEBUG = "1" (PowerShell)
```

---

## Playwright Inspector Shortcuts (Debug Mode)

When running `npm run test:debug`:
- **Step Over**: `s`
- **Step In**: `i`
- **Step Out**: `o`
- **Resume**: `c`
- **Pause**: `p`

---

## Test Configuration Details

### Browser Settings (from playwright.config.js)
```javascript
headless: false           // Browser runs visible
slowMo: 500              // 500ms delay between actions
timeout: 30000           // 30 second timeout
trace: 'on-first-retry'  // Trace on first failure
screenshot: 'only-on-failure'
video: 'retain-on-failure'
```

### Reporters Configured
```
1. HTML Report       - Browser-viewable test report
2. List Reporter     - Console output
3. JSON Reporter     - Machine-readable results
```

---

## Quick Workflow Example

```bash
# 1. Navigate to project
cd c:\Users\Saloni Tiwari\OneDrive\Desktop\TacticalEdgeAI

# 2. Install dependencies (first time only)
npm install

# 3. Run tests with visible browser
npm run test:headed

# 4. View test report
npm run report

# 5. Check logs
type logs/tests.log
```

---

## Performance Tips

### Run Tests Faster (Remove slowMo)
Edit `playwright.config.js`:
```javascript
slowMo: 0  // Remove slowdown
```

### Run Tests in Headless Mode
```bash
npx playwright test --project=chromium
```

### Run Single Browser
```bash
npx playwright test --project=chromium
```

### Parallel Execution
```bash
npx playwright test --workers=4
```

### Sequential Execution
```bash
npx playwright test --workers=1
```

---

## Continuous Integration (CI)

### GitHub Actions Example
```bash
npm install
npm test
```

### CI Mode (Automatic)
- Runs with headless: true
- Retries: 2 attempts
- Workers: 1 (sequential)

---

## Cleanup Commands

### Remove Test Reports
```bash
rmdir /s /q playwright-report
rmdir /s /q test-results
```

### Remove Logs
```bash
del logs/tests.log
del logs/errors.log
```

### Full Cleanup
```bash
rmdir /s /q node_modules
rmdir /s /q playwright-report
rmdir /s /q test-results
del package-lock.json
```

---

## Additional Resources

### Playwright Documentation
- Official: https://playwright.dev
- API: https://playwright.dev/docs/api/class-test
- Configuration: https://playwright.dev/docs/test-configuration

### GitHub API Documentation
- https://docs.github.com/en/rest

### Axios Documentation
- https://axios-http.com/docs/intro

### Winston Logger Documentation
- https://github.com/winstonjs/winston

---

## Error Messages & Solutions

| Error | Solution |
|-------|----------|
| `playwright browsers not found` | Run `npx playwright install` |
| `npm command not found` | Install Node.js from nodejs.org |
| `Port 9222 already in use` | Kill existing Chrome process |
| `Timeout waiting for selector` | Increase timeout in playwright.config.js |
| `Cannot find module` | Run `npm install` again |
| `Permission denied on logs folder` | Check write permissions |

---

**Last Updated**: January 16, 2026
**Version**: 1.0.0
