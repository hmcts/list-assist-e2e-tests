import { CommonConfig, ProjectsConfig } from "@hmcts/playwright-common";
import { defineConfig } from "@playwright/test";

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  ...CommonConfig.recommended,
  testDir: "./playwright-e2e",
  snapshotDir: "./playwright-e2e/snapshots",
  reporter: [
    [
      "allure-playwright",
      {
        resultsDir: process.env.ALLURE_RESULTS_DIR || "allure-results",
        environmentInfo: {
          application: "List Assist",
          test_environment: process.env.ENVIRONMENT || "local",
          application_release_version:
            process.env.APP_RELEASE_VERSION ||
            process.env.APP_VERSION ||
            process.env.RELEASE_VERSION ||
            "unknown",
          jenkins_build_number: process.env.BUILD_NUMBER || "local",
          node_version: process.version,
        },
      },
    ],
    [
      "blob",
      {
        outputDir: process.env.BLOB_REPORT_DIR || "blob-report",
      },
    ],
    ["html", { open: "never", collapsed: true }],
    ["list"],
    [
      "junit",
      {
        outputFile: "test-results/results.xml",
      },
    ],
  ],

  projects: [
    {
      name: "setup",
      testMatch: /global\.setup\.ts/,
    },
    {
      name: "teardown",
      testMatch: /global\.teardown\.ts/,
    },
    {
      ...ProjectsConfig.chrome,
      timeout: 360_000,
      dependencies: ["setup"],
  //     use: {
  //   ...ProjectsConfig.chrome.use,
  //   launchOptions: {
  //     slowMo: 200,
  //   },
  // },
      testMatch: ["**/regression/**/*.spec.ts"],
    },
    {
      ...ProjectsConfig.edge,
      timeout: 360_000,
      dependencies: ["setup"],
      testMatch: ["**/regression/**/*.spec.ts"],
    },
    {
      ...ProjectsConfig.firefox,
      timeout: 360_000,
      dependencies: ["setup"],
      testMatch: ["**/regression/**/*.spec.ts"],
    },
    {
      ...ProjectsConfig.webkit,
      dependencies: ["setup"],
      testMatch: ["**/regression/**/*.spec.ts"],
    },
    {
      ...ProjectsConfig.chrome,
      name: "bvt-chrome",
      timeout: 360_000,
      testMatch: ["**/bvt/**"],
    },
    {
      ...ProjectsConfig.edge,
      name: "bvt-edge",
      timeout: 360_000,
      testMatch: ["**/bvt/**"],
    },
    {
      ...ProjectsConfig.firefox,
      name: "bvt-firefox",
      timeout: 360_000,
      testMatch: ["**/bvt/**"],
    },
    {
      ...ProjectsConfig.webkit,
      name: "bvt-webkit",
      testMatch: ["**/bvt/**"],
    },
  ],
});
