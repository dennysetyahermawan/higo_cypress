//const { defineConfig } = require("cypress");
const { defineConfig } = require("cypress");
const {
  beforeRunHook,
  afterRunHook,
} = require("cypress-mochawesome-reporter/lib");

module.exports = defineConfig({
  chromeWebSecurity: false,
  projectId: "4d3z4z",
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reporterEnabled: "mochawesome",
    mochawesomeReporterOptions: {
      reportDir: "cypress/reports",
      quiet: true,
      overwrite: true,
      html: true,
      json: true,
      embeddedScreenshots: true,
      video: true,
      charts: true,
      reportPageTitle: "Cypress Inline Report",
      inlineAssets: true,
    },
  },
  pageLoadTimeout: 50000,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require("cypress-mochawesome-reporter/plugin")(on);
      on("before:run", async (details) => {
        console.log("override before:run");
        await beforeRunHook(details);
      });

      on("after:run", async () => {
        console.log("override after:run");
        await afterRunHook();
      });

       on('task', {
        log(message) {
          console.log(message)
          return null
        }
      })

      config.specPattern = [
        "cypress/e2e/**/*.cy.js",
      ];
      return config;
    },
    env: {
      recordKey: process.env.CYPRESS_RECORD_KEY,
    },

    viewportHeight: 800,
    viewportWidth: 1700,
    experimentalStudio: true,
  },
});
