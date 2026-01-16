const { test, expect } = require('@playwright/test');
const axios = require('axios');
const {
  getTestLogger,
  logStep,
  logAssertion,
  logAPICall,
  logAPIResponse,
  logError,
} = require('./logger');

test.describe('GitHub API Tests', () => {
  let testLogger;
  const baseUrl = 'https://api.github.com';

  // Create axios instance with base configuration
  const apiClient = axios.create({
    baseURL: baseUrl,
    timeout: 10000,
  });

  test.beforeEach(async () => {
    testLogger = getTestLogger('test_repository_api');
    testLogger.info('='.repeat(60));
    testLogger.info('Starting new API test');
  });

  test('GET /repos/facebook/react - Verify repository metadata', async () => {
    try {
      const endpoint = '/repos/facebook/react';
      logAPICall(testLogger, 'GET', endpoint);

      logStep(testLogger, 'Sending GET request to fetch React repository');
      const response = await apiClient.get(endpoint);

      // Verify status code is 200
      logAssertion(testLogger, `Status code is 200: ${response.status}`);
      expect(response.status).toBe(200);
      logAPIResponse(testLogger, response.status, 'OK');

      // Verify response data structure
      logStep(testLogger, 'Verifying response data structure');
      const data = response.data;

      // Check repository name
      logAssertion(testLogger, `Repository name is "react": ${data.name}`);
      expect(data.name).toBe('react');

      // Check owner login
      logAssertion(testLogger, `Owner login is "facebook": ${data.owner.login}`);
      expect(data.owner.login).toBe('facebook');

      // Check stargazers count
      logAssertion(testLogger, `Stargazers count (${data.stargazers_count}) is greater than 100,000`);
      expect(data.stargazers_count).toBeGreaterThan(100000);

      // Check repository is not private
      logAssertion(testLogger, `Repository is public (private = false): ${data.private}`);
      expect(data.private).toBe(false);

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'API test failed', error);
      throw error;
    }
  });

  test('GET /repos/facebook/react/contents - Verify repository contents', async () => {
    try {
      const endpoint = '/repos/facebook/react/contents';
      logAPICall(testLogger, 'GET', endpoint);

      logStep(testLogger, 'Sending GET request to fetch repository contents');
      const response = await apiClient.get(endpoint);

      // Verify status code is 200
      logAssertion(testLogger, `Status code is 200: ${response.status}`);
      expect(response.status).toBe(200);
      logAPIResponse(testLogger, response.status, 'OK');

      // Verify response is an array
      logStep(testLogger, 'Verifying response is an array');
      const contents = response.data;
      logAssertion(testLogger, `Response is an array with ${contents.length} items`);
      expect(Array.isArray(contents)).toBe(true);
      expect(contents.length).toBeGreaterThan(0);

      // Check for README.md
      logStep(testLogger, 'Checking for README.md in contents');
      const readmeFile = contents.find(item => item.name === 'README.md');
      logAssertion(testLogger, `README.md found in repository: ${readmeFile ? 'yes' : 'no'}`);
      expect(readmeFile).toBeDefined();
      expect(readmeFile.type).toBe('file');

      // Check for package.json
      logStep(testLogger, 'Checking for package.json in contents');
      const packageFile = contents.find(item => item.name === 'package.json');
      logAssertion(testLogger, `package.json found in repository: ${packageFile ? 'yes' : 'no'}`);
      expect(packageFile).toBeDefined();
      expect(packageFile.type).toBe('file');

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'API test failed', error);
      throw error;
    }
  });

  test('GET /repos/microsoft/nonexistent-repo-12345 - Verify 404 error handling', async () => {
    try {
      const endpoint = '/repos/microsoft/nonexistent-repo-12345';
      logAPICall(testLogger, 'GET', endpoint);

      logStep(testLogger, 'Sending GET request for non-existent repository');
      
      let errorResponse = null;
      try {
        await apiClient.get(endpoint);
      } catch (error) {
        errorResponse = error.response;
      }

      // Verify status code is 404
      logAssertion(testLogger, `Status code is 404: ${errorResponse?.status}`);
      expect(errorResponse?.status).toBe(404);
      logAPIResponse(testLogger, errorResponse?.status, 'Not Found');

      // Verify error message contains "Not Found"
      logStep(testLogger, 'Verifying error message');
      const errorData = errorResponse?.data;
      logAssertion(testLogger, `Error message contains "Not Found": ${errorData?.message}`);
      expect(errorData?.message).toContain('Not Found');

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'API test failed', error);
      throw error;
    }
  });

  test('Verify GitHub API rate limiting headers', async () => {
    try {
      const endpoint = '/repos/microsoft/vscode';
      logAPICall(testLogger, 'GET', endpoint);

      logStep(testLogger, 'Sending GET request to fetch headers');
      const response = await apiClient.get(endpoint);

      // Verify status code is 200
      logAssertion(testLogger, `Status code is 200: ${response.status}`);
      expect(response.status).toBe(200);

      // Check for X-RateLimit-Limit header
      logStep(testLogger, 'Verifying rate limit headers');
      const rateLimitHeader = response.headers['x-ratelimit-limit'];
      logAssertion(testLogger, `X-RateLimit-Limit header exists: ${rateLimitHeader}`);
      expect(rateLimitHeader).toBeDefined();

      // Check for X-RateLimit-Remaining header
      const rateLimitRemaining = response.headers['x-ratelimit-remaining'];
      logAssertion(testLogger, `X-RateLimit-Remaining header exists: ${rateLimitRemaining}`);
      expect(rateLimitRemaining).toBeDefined();

      // Verify header values are numbers
      logStep(testLogger, 'Verifying header values are valid');
      const limitValue = parseInt(rateLimitHeader);
      const remainingValue = parseInt(rateLimitRemaining);
      
      logAssertion(testLogger, `Rate limit value: ${limitValue}`);
      logAssertion(testLogger, `Remaining requests: ${remainingValue}`);
      
      expect(Number.isInteger(limitValue)).toBe(true);
      expect(Number.isInteger(remainingValue)).toBe(true);
      expect(limitValue).toBeGreaterThan(0);
      expect(remainingValue).toBeGreaterThanOrEqual(0);

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'API test failed', error);
      throw error;
    }
  });

  test('GET /repos/microsoft/vscode - Verify VSCode repository data', async () => {
    try {
      const endpoint = '/repos/microsoft/vscode';
      logAPICall(testLogger, 'GET', endpoint);

      logStep(testLogger, 'Sending GET request to fetch VSCode repository');
      const response = await apiClient.get(endpoint);

      // Verify status code is 200
      logAssertion(testLogger, `Status code is 200: ${response.status}`);
      expect(response.status).toBe(200);
      logAPIResponse(testLogger, response.status, 'OK');

      const data = response.data;

      // Verify basic repository properties
      logStep(testLogger, 'Verifying VSCode repository properties');
      
      logAssertion(testLogger, `Repository name is "vscode": ${data.name}`);
      expect(data.name).toBe('vscode');

      logAssertion(testLogger, `Owner login is "microsoft": ${data.owner.login}`);
      expect(data.owner.login).toBe('microsoft');

      logAssertion(testLogger, `Repository is public (private = false): ${data.private}`);
      expect(data.private).toBe(false);

      // Verify repository has stars
      logAssertion(testLogger, `Stargazers count is greater than 100,000: ${data.stargazers_count}`);
      expect(data.stargazers_count).toBeGreaterThan(100000);

      // Verify language information
      logAssertion(testLogger, `Primary language is TypeScript: ${data.language}`);
      expect(data.language).toBe('TypeScript');

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'API test failed', error);
      throw error;
    }
  });

  test('GET /repos - Verify API connection and basic response', async () => {
    try {
      const endpoint = '/repos/torvalds/linux';
      logAPICall(testLogger, 'GET', endpoint);

      logStep(testLogger, 'Sending GET request to verify API connectivity');
      const response = await apiClient.get(endpoint);

      // Verify status code is 200
      logAssertion(testLogger, `Status code is 200: ${response.status}`);
      expect(response.status).toBe(200);
      logAPIResponse(testLogger, response.status, 'OK');

      // Verify response has expected fields
      logStep(testLogger, 'Verifying response structure');
      const data = response.data;
      
      const requiredFields = ['id', 'name', 'owner', 'stargazers_count', 'description'];
      requiredFields.forEach(field => {
        logAssertion(testLogger, `Response contains field "${field}": ${field in data}`);
        expect(data).toHaveProperty(field);
      });

      testLogger.info('✅ Test completed successfully');
    } catch (error) {
      logError(testLogger, 'API test failed', error);
      throw error;
    }
  });
});
