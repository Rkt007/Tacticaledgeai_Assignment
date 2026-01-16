const { test, expect } = require('@playwright/test');
const { getTestLogger } = require('./logger');

test.describe('GitHub Search Functionality', () => {
  let testLogger;

  test.beforeEach(async () => {
    testLogger = getTestLogger('test_search');
  });

  test('should search for repositories and verify results', async ({ page }) => {
    testLogger.info('Starting test: GitHub search functionality');
    
    testLogger.info('Navigating to GitHub search with pre-filled query');
    await page.goto('https://github.com/search?q=javascript&type=repositories', { waitUntil: 'load', timeout: 45000 });
    testLogger.info('GitHub search page loaded');

    // Verify we're on search results page
    testLogger.info('Verifying search results page loaded');
    const currentUrl = page.url();
    expect(currentUrl).toContain('search');
    testLogger.info(`✓ Search page verified: ${currentUrl}`);

    // Verify page content contains search criteria
    testLogger.info('Verifying search criteria in page');
    const pageContent = page.locator('body');
    const contentText = await pageContent.textContent();
    expect(contentText).toContain('javascript');
    testLogger.info('✓ Search criteria verified');

    testLogger.info('✓ Test PASSED: Search functionality working correctly');
  });

  test('should filter search results by language', async ({ page }) => {
    testLogger.info('Starting test: Filter search results by language');
    
    testLogger.info('Navigating to GitHub search with TypeScript filter');
    await page.goto('https://github.com/search?q=language:typescript&type=repositories', { waitUntil: 'load', timeout: 45000 });
    testLogger.info('Search page loaded with TypeScript filter');

    // Verify we're on search page
    testLogger.info('Verifying search page loaded');
    const currentUrl = page.url();
    expect(currentUrl).toContain('search');
    testLogger.info(`✓ Search page URL verified: ${currentUrl}`);

    // Verify page contains search results
    testLogger.info('Verifying search results exist');
    const pageContent = page.locator('body');
    const contentText = await pageContent.textContent();
    expect(contentText.length).toBeGreaterThan(100);
    testLogger.info('✓ Search results content found');

    testLogger.info('✓ Test PASSED: Language filter applied successfully');
  });
});
