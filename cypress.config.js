const { defineConfig } = require('cypress');

module.exports = defineConfig({
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: false,  // to disable HTML report generation, set to true to generate HTML reports
    json: true
  },

  e2e: {
    // baseUrl: 'http://192.168.88.52:8070/web#action=150&cids=1&menu_id=107', // To Do Web App Local
    // baseUrl: 'https://61efe41b61d5000008577c36--fervent-einstein-405a63.netlify.app/', // To Do Web App Hosted
    baseUrl: "https://erptest.bajratechnologies.com",
    screenshotOnRunFailure: true,  // Take screenshots on test failure
    video: true,  // Record videos of test runs

    setupNodeEvents(on, config) {
       // implement node event listeners here
    },
  },
});
