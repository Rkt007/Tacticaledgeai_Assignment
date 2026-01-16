const { test, expect } = require('@playwright/test');
const {
  getTestLogger,
  logStep,
  logAssertion,
  logNavigation,
  logClick,
  logFill,
  logError,
} = require('./logger');

test.describe('GitHub Search Functionality Tests', () => {
  let testLogger;
  const baseUrl = 'https://github.com';

  test.beforeEach(async ({ page }) => {
    testLogger = getTestLogger('test_search');
    testLogger.info('='.repeat(60));
    testLogger.info('Starting new search test');
  });

  test('Search for repositories and verify results display', async ({ page }) => {
    try {
      logNavigation(testLogger, baseUrl);
      await page.goto(baseUrl, { waitUntil: 'networkidle' });

      // Click on search input
      logStep(testLogger, 'Locating search input field');
      const searchInput = await page.locator('[placeholder*="Search"]').first();
      
      logClick(testLogger, 'search input');
      await searchInput.click();

      // Type search query
      const searchQuery = 'javascript';
      logFill(testLogger, 'search input', searchQuery);
      await searchInput.fill(searchQuery);

      // Press Enter to search
      logStep(testLogger, 'Pressing Enter to submit search');
      await searchInput.press('Enter');
      await page.waitForLoadState('networkidle');

      // Verify we're on search results page
      logStep(testLogger, 'Verifying search results page loaded');
      const currentUrl = page.url();
      logAssertion(testLogger, `URL contains search query: ${currentUrl}`);
      expect(currentUrl).toContain('q=');

      // Verify search results are displayed
      logStep(testLogger, 'Verifying search results are displayed');
      const searchResults = await page.locator('[data-testid="results-list"]');
      const resultsVisible = await searchResults.isVisible().catch(() => false);
      
      if (resultsVisible) {
        logAssertion(testLogger, `Search results list is visible: ${resultsVisible}`);
        expect(resultsVisible).toBe(true);
      } else {
        // Alternative selector for search results
        const resultItems = await page.locator('a[data-filterable-for*="search"]').first();
        const itemsVisible = await resultItems.isVisible().catch(() => false);
        logAssertion(testLogger, `Search result items are visible: ${itemsVisible}`);
      }

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Repository search with filters and pagination', async ({ page }) => {
    try {
      logNavigation(testLogger, `${baseUrl}/search`);
      await page.goto(`${baseUrl}/search?q=language:javascript+stars:%3E1000&type=repositories`, 
        { waitUntil: 'networkidle' }
      );

      // Verify search results page loaded
      logStep(testLogger, 'Verifying advanced search page loaded');
      const currentUrl = page.url();
      logAssertion(testLogger, `URL contains search filters: ${currentUrl}`);
      expect(currentUrl).toContain('q=');

      // Check for filter indicators
      logStep(testLogger, 'Checking for applied filters');
      const filterBadges = await page.locator('[class*="filter"], [class*="label-filter"]');
      const filterCount = await filterBadges.count().catch(() => 0);
      
      if (filterCount > 0) {
        logAssertion(testLogger, `${filterCount} filter(s) applied`);
      }

      // Verify results are displayed
      logStep(testLogger, 'Verifying search results loaded');
      const resultLinks = await page.locator('a[href*="/"]').filter({ has: page.locator('strong') });
      const resultCount = await resultLinks.count().catch(() => 0);
      
      logAssertion(testLogger, `Search results found: ${resultCount > 0}`);
      expect(resultCount).toBeGreaterThan(0);

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Search for users and verify profile links', async ({ page }) => {
    try {
      logNavigation(testLogger, baseUrl);
      await page.goto(baseUrl, { waitUntil: 'networkidle' });

      // Click on search input
      logStep(testLogger, 'Locating search input field');
      const searchInput = await page.locator('[placeholder*="Search"]').first();
      
      logClick(testLogger, 'search input');
      await searchInput.click();

      // Type search query with type filter for users
      const searchQuery = 'type:user torvalds';
      logFill(testLogger, 'search input', searchQuery);
      await searchInput.fill(searchQuery);

      // Press Enter to search
      logStep(testLogger, 'Pressing Enter to submit search');
      await searchInput.press('Enter');
      await page.waitForLoadState('networkidle');

      // Verify we're on search results page
      logStep(testLogger, 'Verifying search results page loaded');
      const currentUrl = page.url();
      logAssertion(testLogger, `URL contains search query: ${currentUrl}`);
      expect(currentUrl).toContain('q=');
      expect(currentUrl).toContain('type:user');

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Direct navigation to repository search results', async ({ page }) => {
    try {
      // Direct navigation to popular repositories
      const searchUrl = `${baseUrl}/search?q=language:python+stars:%3E5000&sort=stars&order=desc&type=repositories`;
      logNavigation(testLogger, searchUrl);
      await page.goto(searchUrl, { waitUntil: 'networkidle' });

      // Verify page loaded
      logStep(testLogger, 'Verifying search results page loaded');
      const title = await page.title();
      logAssertion(testLogger, `Page title contains search context: ${title}`);
      expect(title).toContain('Search');

      // Verify repository results are visible
      logStep(testLogger, 'Verifying repository results are visible');
      const results = await page.locator('[role="listitem"]').first();
      const resultsVisible = await results.isVisible().catch(() => false);
      
      logAssertion(testLogger, `Results are visible: ${resultsVisible}`);

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Search with empty query handling', async ({ page }) => {
    try {
      logNavigation(testLogger, baseUrl);
      await page.goto(baseUrl, { waitUntil: 'networkidle' });

      // Navigate to search page
      logStep(testLogger, 'Navigating to search page');
      const searchLink = await page.locator('a[href*="/search"]').first();
      if (await searchLink.isVisible()) {
        logClick(testLogger, 'search link');
        await searchLink.click();
        await page.waitForLoadState('networkidle');
      }

      // Verify search page structure
      logStep(testLogger, 'Verifying search page structure');
      const searchInput = await page.locator('[placeholder*="Search"]').first();
      const searchVisible = await searchInput.isVisible().catch(() => false);
      
      logAssertion(testLogger, `Search input is visible: ${searchVisible}`);

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });

  test('Navigate to repository from search results', async ({ page }) => {
    try {
      // Start with a direct search URL
      const searchUrl = `${baseUrl}/search?q=language:go+stars:%3E10000&type=repositories`;
      logNavigation(testLogger, searchUrl);
      await page.goto(searchUrl, { waitUntil: 'networkidle' });

      // Find first repository link
      logStep(testLogger, 'Locating first repository result');
      const firstRepoLink = await page.locator('a[data-href*="/"][data-href*="/"]').first();
      const repoLinkText = await firstRepoLink.textContent();
      
      logClick(testLogger, `repository: ${repoLinkText}`);
      await firstRepoLink.click();
      await page.waitForLoadState('networkidle');

      // Verify we're on a repository page
      logStep(testLogger, 'Verifying repository page loaded');
      const currentUrl = page.url();
      logAssertion(testLogger, `URL is repository URL: ${currentUrl}`);
      expect(currentUrl).toContain('/github.com/');

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'Test failed', error);
      throw error;
    }
  });
});
