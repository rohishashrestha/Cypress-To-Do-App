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
    baseUrl: 'http://192.168.88.52:8070/', // To Do Web App Local
    screenshotOnRunFailure: true,  // Take screenshots on test failure
    video: true,  // Record videos of test runs

    setupNodeEvents(on, config) {
       // implement node event listeners here
    },
  },
});
