const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:62195",
    specPattern: "cypress/e2e/*.cy.js",
    supportFile: "cypress/support/e2e.js",
  },
});
