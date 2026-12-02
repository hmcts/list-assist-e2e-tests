import { defineConfig } from "allure";

export default defineConfig({
  name: "List Assist Automation Report",
  output: "./allure-report",
  plugins: {
    awesome: {
      options: {
        reportName: "Test Results",
      },
    },
    dashboard: {
      options: {
        reportName: "Dashboard",
      },
    },
  },
});