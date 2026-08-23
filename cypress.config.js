const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      baseUrl: 'https://fullstack-steam-berkah.vercel.app/login'
    },
  },
});
