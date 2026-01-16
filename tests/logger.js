const winston = require('winston');
const path = require('path');

/**
 * Winston Logger Configuration
 * Logs all test actions and assertions to console and file
 */

const logDir = path.join(__dirname, '../logs');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.printf(({ timestamp, level, message, context }) => {
      const ctx = context ? ` [${context}]` : '';
      return `${timestamp} [${level.toUpperCase()}]${ctx} ${message}`;
    })
  ),
  defaultMeta: { service: 'github-interface-tests' },
  transports: [
    // Console transport - for real-time visibility
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.printf(({ timestamp, level, message, context }) => {
          const ctx = context ? ` [${context}]` : '';
          return `${timestamp} [${level}]${ctx} ${message}`;
        })
      ),
    }),
    // File transport - for persistent logs
    new winston.transports.File({
      filename: path.join(logDir, 'tests.log'),
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
    // Error file transport
    new winston.transports.File({
      filename: path.join(logDir, 'errors.log'),
      level: 'error',
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    }),
  ],
});

/**
 * Create a child logger with test context
 * @param {string} testName - Name of the test
 * @returns {winston.Logger} Child logger instance
 */
function getTestLogger(testName) {
  return logger.child({ context: testName });
}

/**
 * Log test step
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} message - Step description
 */
function logStep(testLogger, message) {
  testLogger.info(`📋 ${message}`);
}

/**
 * Log assertion
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} message - Assertion description
 */
function logAssertion(testLogger, message) {
  testLogger.info(`✓ ${message}`);
}

/**
 * Log navigation
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} url - URL navigated to
 */
function logNavigation(testLogger, url) {
  testLogger.info(`🌐 Navigating to ${url}`);
}

/**
 * Log click action
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} locator - Element locator
 */
function logClick(testLogger, locator) {
  testLogger.info(`🖱️ Clicking on ${locator}`);
}

/**
 * Log fill action
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} locator - Element locator
 * @param {string} value - Value being filled
 */
function logFill(testLogger, locator, value) {
  testLogger.info(`✍️ Filling ${locator} with "${value}"`);
}

/**
 * Log API call
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} method - HTTP method
 * @param {string} url - API endpoint
 */
function logAPICall(testLogger, method, url) {
  testLogger.info(`📡 ${method} ${url}`);
}

/**
 * Log API response
 * @param {winston.Logger} testLogger - Logger instance
 * @param {number} status - HTTP status code
 * @param {string} message - Response message
 */
function logAPIResponse(testLogger, status, message) {
  testLogger.info(`📬 Response: ${status} ${message}`);
}

/**
 * Log error
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} message - Error message
 * @param {Error} error - Error object
 */
function logError(testLogger, message, error) {
  testLogger.error(`❌ ${message}`, error ? error.message : '');
}

/**
 * Log warning
 * @param {winston.Logger} testLogger - Logger instance
 * @param {string} message - Warning message
 */
function logWarning(testLogger, message) {
  testLogger.warn(`⚠️ ${message}`);
}

module.exports = {
  logger,
  getTestLogger,
  logStep,
  logAssertion,
  logNavigation,
  logClick,
  logFill,
  logAPICall,
  logAPIResponse,
  logError,
  logWarning,
};
