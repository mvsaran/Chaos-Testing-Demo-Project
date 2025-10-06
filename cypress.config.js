const { defineConfig } = require('cypress');
const { install } = require('cypress-log-to-output');

module.exports = defineConfig({
  reporter: 'cypress-mochawesome-reporter',
  screenshotOnRunFailure: false,
  video: false,
  pageLoadTimeout: 120000,
  defaultCommandTimeout: 10000,
  e2e: {
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      install(on);
      
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.name === 'chrome' || browser.name === 'electron') {
          launchOptions.args = launchOptions.args || [];
          launchOptions.args.push('--disable-dev-shm-usage');
        }
        return launchOptions;
      });
    },
    baseUrl: 'https://www.demoblaze.com',
  },
});