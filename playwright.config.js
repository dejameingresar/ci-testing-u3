const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 30000,
  fullyParallel: true,
  reporter: [
    ["list"],
    ["junit", { outputFile: "reports/junit.xml" }]
  ],
  use: {
    baseURL: "http://127.0.0.1:4173",
    trace: "retain-on-failure"
  },
  webServer: {
    command: "npx http-server public -p 4173 -c-1",
    port: 4173,
    reuseExistingServer: !process.env.CI,
    timeout: 30000
  }
});
