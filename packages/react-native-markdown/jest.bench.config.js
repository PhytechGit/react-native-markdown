const base = require('./jest.config');

module.exports = {
  ...base,
  testMatch: ['<rootDir>/bench/**/*.bench.ts'],
};
