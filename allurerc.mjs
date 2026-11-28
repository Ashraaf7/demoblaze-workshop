/**
 * Allure 3 configuration, read by the Allure CLI from the project root.
 *
 * Exported as a plain object so the config has no runtime dependency on the CLI package.
 */
export default {
  name: "Demoblaze - Test Report",
  output: "./allure3-report",
  plugins: {
    awesome: {
      options: {
        reportName: "Demoblaze - Test Report",
        singleFile: true,
        reportLanguage: "en",
      },
    },
  },
};
