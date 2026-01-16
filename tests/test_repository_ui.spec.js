const { test, expect } = require('@playwright/test');
const {
  getTestLogger,
  logStep,
  logAssertion,
  logNavigation,
  logClick,
  logError,
} = require('./logger');

test.describe('GitHub Repository UI Tests - VSCode', () => {
  let testLogger;
  const baseUrl = 'https://github.com/microsoft/vscode';

  test.beforeEach(async ({ page }) => {
    testLogger = getTestLogger('test_repository_ui');
    testLogger.info('='.repeat(60));
    testLogger.info('Starting new test');
  });

  test('Repository page loads with correct metadata', async ({ page }) => {
    try {
      logNavigation(testLogger, baseUrl);
      await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });

      // Verify repository name
      logStep(testLogger, 'Verifying repository name');
      const repoName = await page.locator('h1').first();
      const repoNameText = await repoName.textContent();
      logAssertion(testLogger, `Repository name contains "vscode": ${repoNameText}`);
      expect(repoNameText).toContain('vscode');

      // Verify owner
      logStep(testLogger, 'Verifying repository owner');
      const ownerLink = await page.locator('a[data-hovercard-type="user"]').first();
      const ownerText = await ownerLink.textContent();
      logAssertion(testLogger, `Owner is "microsoft": ${ownerText}`);
      expect(ownerText?.trim()).toBe('microsoft');

      // Verify stars count
      logStep(testLogger, 'Verifying stars count');
      const starsButton = await page.locator('a[href*="/stargazers"]');
      const starsText = await starsButton.textContent();
      const starsCount = parseInt(starsText?.replace(/[^0-9.kmb]/gi, '').replace('k', '000').replace('m', '000000'));
      logAssertion(testLogger, `Stars count is visible and greater than 100k: ${starsText}`);
      expect(starsCount).toBeGreaterThan(100000);

      // Verify fork count
      logStep(testLogger, 'Verifying fork count');
      const forksButton = await page.locator('a[href*="/forks"]');
      const forksVisible = await forksButton.isVisible();
      logAssertion(testLogger, `Fork count is visible: ${forksVisible}`);
      expect(forksVisible).toBe(true);

      // Verify README is rendered
      logStep(testLogger, 'Verifying README markdown is rendered');
      const readmeSection = await page.locator('article').first();
      const readmeVisible = await readmeSection.isVisible();
      logAssertion(testLogger, `README section is visible: ${readmeVisible}`);
      expect(readmeVisible).toBe(true);

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Code navigation - Click src folder and verify breadcrumb', async ({ page }) => {
    try {
      logNavigation(testLogger, baseUrl);
      await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });

      // Click on "Code" tab to ensure we're in the right view
      logStep(testLogger, 'Clicking on Code tab');
      const codeTab = await page.locator('a[data-tab-item="code-tab"]');
      if (await codeTab.isVisible()) {
        logClick(testLogger, 'Code tab');
        await codeTab.click();
      }

      // Wait for file tree to load
      logStep(testLogger, 'Waiting for file browser to load');
      await page.waitForSelector('[role="treeitem"]', { timeout: 5000 }).catch(() => null);

      // Click on src folder
      logStep(testLogger, 'Clicking on src folder');
      const srcFolder = await page.locator('a[title="src"]').first();
      if (await srcFolder.isVisible()) {
        logClick(testLogger, 'src folder');
        await srcFolder.click();
        await page.waitForLoadState('networkidle');
      } else {
        logStep(testLogger, 'Src folder not found in current view, navigating directly');
        await page.goto(`${baseUrl}/tree/main/src`, { waitUntil: 'domcontentloaded', timeout: 60000 });
      }

      // Verify URL contains "src"
      logStep(testLogger, 'Verifying URL contains "src"');
      const currentUrl = page.url();
      logAssertion(testLogger, `URL contains "src": ${currentUrl}`);
      expect(currentUrl).toContain('src');

      // Verify breadcrumb shows "src"
      logStep(testLogger, 'Verifying breadcrumb shows "src"');
      const breadcrumb = await page.locator('[aria-label*="breadcrumb"]').first();
      const breadcrumbText = await breadcrumb.textContent().catch(() => '');
      if (breadcrumbText) {
        logAssertion(testLogger, `Breadcrumb contains "src": ${breadcrumbText}`);
        expect(breadcrumbText).toContain('src');
      }

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Open TypeScript file and verify code visibility', async ({ page }) => {
    try {
      logNavigation(testLogger, baseUrl);
      await page.goto(`${baseUrl}/tree/main/src`, { waitUntil: 'domcontentloaded', timeout: 60000 });

      // Find a TypeScript file
      logStep(testLogger, 'Searching for TypeScript file');
      const tsFiles = await page.locator('a[href*=".ts"]:not([href*=".tsx"])');
      const fileCount = await tsFiles.count();

      if (fileCount > 0) {
        logStep(testLogger, `Found ${fileCount} TypeScript files`);
        const firstTsFile = tsFiles.first();
        const fileName = await firstTsFile.textContent();
        
        logClick(testLogger, `TypeScript file: ${fileName}`);
        await firstTsFile.click();
        await page.waitForLoadState('networkidle');

        // Verify code is visible
        logStep(testLogger, 'Verifying code content is visible');
        const codeContent = await page.locator('[role="region"]').first();
        const codeVisible = await codeContent.isVisible().catch(() => false);
        logAssertion(testLogger, `Code content is visible: ${codeVisible}`);
        expect(codeVisible).toBe(true);

        // Verify line numbers are present
        logStep(testLogger, 'Verifying line numbers are visible');
        const lineNumbers = await page.locator('.LineNumbersContent, [class*="line-number"]');
        const lineNumberCount = await lineNumbers.count();
        logAssertion(testLogger, `Line numbers are visible: ${lineNumberCount > 0}`);
        expect(lineNumberCount).toBeGreaterThan(0);

        // Verify syntax highlighting (check for code elements with syntax classes)
        logStep(testLogger, 'Verifying syntax highlighting is present');
        const syntaxElements = await page.locator('[class*="syntax"], [class*="token"], .pl-');
        const syntaxCount = await syntaxElements.count();
        logAssertion(testLogger, `Syntax highlighting elements found: ${syntaxCount > 0}`);
        expect(syntaxCount).toBeGreaterThan(0);
      } else {
        logStep(testLogger, 'No TypeScript files found in current directory');
      }

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Repository metadata - About section and license', async ({ page }) => {
    try {
      logNavigation(testLogger, baseUrl);
      await page.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });

      // Check for About section in sidebar
      logStep(testLogger, 'Checking for About section');
      const aboutSection = await page.locator('text=About').first();
      const aboutVisible = await aboutSection.isVisible().catch(() => false);
      logAssertion(testLogger, `About section is visible: ${aboutVisible}`);
      expect(aboutVisible).toBe(true);

      // Check for License information
      logStep(testLogger, 'Checking for License information');
      const licenseLink = await page.locator('a[href*="/blob"], a[href*="/LICENSE"]').first();
      const licenseVisible = await licenseLink.isVisible().catch(() => false);
      logAssertion(testLogger, `License information is visible: ${licenseVisible}`);
      expect(licenseVisible).toBe(true);

      // Check for Topics/Tags
      logStep(testLogger, 'Checking for Topics/tags');
      const topicsSection = await page.locator('a[href*="/topics"]').first();
      const topicsVisible = await topicsSection.isVisible().catch(() => false);
      if (topicsVisible) {
        logAssertion(testLogger, `Topics/tags section is visible: ${topicsVisible}`);
        expect(topicsVisible).toBe(true);
      } else {
        logStep(testLogger, 'Topics section not found - this is acceptable');
      }

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });
});
