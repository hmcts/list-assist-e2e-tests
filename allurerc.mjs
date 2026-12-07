import { defineConfig } from "allure";

export default defineConfig({
  name: "List Assist Automation Report",
  output: "./allure-report",
  plugins: {
    awesome: {
      options: {
        reportName: "Test Results",
        singleFile: true,
      },
    },
    dashboard: {
      options: {
        reportName: "Dashboard",
        singleFile: true,
      },
    },
    allure2: {
      options: {
        reportName: "Classic Allure Report",
        singleFile: true,
      },
    },
  },
});
