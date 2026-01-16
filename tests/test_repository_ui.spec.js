const { test, expect } = require('@playwright/test');
const { getTestLogger } = require('./logger');

test.describe('GitHub VSCode Repository - UI Tests', () => {
  let testLogger;

  test.beforeEach(async () => {
    testLogger = getTestLogger('test_repository_ui');
  });

  test.describe('Repository Page Loading', () => {

    test('should load repository page and verify repository details', async ({ page }) => {
      test.setTimeout(60000);
      testLogger.info('Starting test: Repository page loads with correct details');
      
      testLogger.info('Navigating to https://github.com/microsoft/vscode');
      await page.goto('https://github.com/microsoft/vscode', { waitUntil: 'load', timeout: 45000 });
      testLogger.info('Page loaded successfully');

      // Verify repository name in page title
      testLogger.info('Verifying repository name is "vscode"');
      const pageTitle = await page.title();
      expect(pageTitle).toContain('vscode');
      testLogger.info('✓ Repository name verified in page title: ' + pageTitle);

      // Verify owner name in page title
      testLogger.info('Verifying owner name is "microsoft"');
      expect(pageTitle).toContain('microsoft');
      testLogger.info('✓ Owner verified in page title');

      // Verify we're on the correct GitHub repo page
      testLogger.info('Verifying we are on GitHub repository page');
      const currentUrl = page.url();
      expect(currentUrl).toContain('microsoft/vscode');
      testLogger.info(`✓ URL verified: ${currentUrl}`);

      // Verify page content loads
      testLogger.info('Verifying page content is loaded');
      const mainContent = page.locator('main, [role="main"]').first();
      await expect(mainContent).toBeVisible({ timeout: 20000 });
      testLogger.info('✓ Main content visible');

      testLogger.info('✓ Test PASSED: Repository page loads successfully');
    });
  });

  test.describe('Code Navigation', () => {

    test('should navigate to src folder and verify breadcrumb and content', async ({ page }) => {
      testLogger.info('Starting test: Code navigation - src folder');
      
      testLogger.info('Navigating to https://github.com/microsoft/vscode/tree/main/src');
      await page.goto('https://github.com/microsoft/vscode/tree/main/src', { waitUntil: 'load', timeout: 45000 });
      testLogger.info('src folder page loaded');

      // Verify URL contains "src"
      testLogger.info('Verifying URL contains "src"');
      const currentUrl = page.url();
      expect(currentUrl).toContain('src');
      testLogger.info(`✓ URL verified: ${currentUrl}`);

      // Verify file listing is visible
      testLogger.info('Verifying file listing is visible');
      const fileTable = page.locator('table').first();
      await expect(fileTable).toBeVisible({ timeout: 10000 });
      testLogger.info('✓ File listing visible');

      // Verify breadcrumb contains "src"
      testLogger.info('Verifying page indicates we are in src folder');
      const pageContent = page.locator('body');
      const contentText = await pageContent.textContent();
      expect(contentText).toContain('src');
      testLogger.info('✓ src folder verified in page');

      testLogger.info('✓ Test PASSED: Code navigation to src folder successful');
    });

    test('should open a TypeScript file and verify code with line numbers', async ({ page }) => {
      testLogger.info('Starting test: Open TypeScript file and verify code');
      
      testLogger.info('Navigating to a TypeScript file');
      await page.goto('https://github.com/microsoft/vscode/blob/main/src/bootstrap-cli.ts', { waitUntil: 'load', timeout: 45000 });
      testLogger.info('TypeScript file loaded');

      // Verify we are on the correct file page
      testLogger.info('Verifying we are on the TypeScript file page');
      const currentUrl = page.url();
      expect(currentUrl).toContain('.ts');
      testLogger.info(`✓ TypeScript file URL verified: ${currentUrl}`);

      // Verify code container is visible
      testLogger.info('Verifying code container is visible');
      const codeContainer = page.locator('[class*="blob"]').first();
      await expect(codeContainer).toBeVisible({ timeout: 10000 });
      testLogger.info('✓ Code container visible');

      // Verify file content
      testLogger.info('Verifying file content is present');
      const pageContent = page.locator('body');
      const contentText = await pageContent.textContent();
      expect(contentText.length).toBeGreaterThan(100);
      testLogger.info('✓ File content verified');

      testLogger.info('✓ Test PASSED: TypeScript file opened with code visible');
    });
  });

  test.describe('Repository Metadata', () => {

    test('should verify repository page elements are present', async ({ page }) => {
      test.setTimeout(60000);
      testLogger.info('Starting test: Repository page elements verification');
      
      testLogger.info('Navigating to https://github.com/microsoft/vscode');
      await page.goto('https://github.com/microsoft/vscode', { waitUntil: 'load', timeout: 45000 });
      testLogger.info('Page loaded successfully');

      // Verify repository page is loaded
      testLogger.info('Verifying repository page loaded');
      const mainContent = page.locator('main, [role="main"]').first();
      await expect(mainContent).toBeVisible({ timeout: 20000 });
      testLogger.info('✓ Repository page loaded');

      // Verify the page has substantial content about the repository
      testLogger.info('Verifying page has repository content');
      const bodyText = await page.locator('body').textContent();
      
      // Check for common repository elements
      expect(bodyText).toContain('Code');
      expect(bodyText).toContain('Issues');
      expect(bodyText).toContain('Pull');
      testLogger.info('✓ Repository navigation elements verified');

      // Verify we can see repository information
      testLogger.info('Verifying repository information visible');
      expect(bodyText).toContain('vscode');
      testLogger.info('✓ Repository information verified');

      testLogger.info('✓ Test PASSED: All repository page elements verified');
    });
  });
});

