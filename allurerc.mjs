const now = new Date();
const reportTitle = `Demoblaze - Test Report - ${now.toISOString()}`;

export default {
  name: reportTitle,
  historyPath: "./allure-history/summary.json",
  appendHistory: true,
  output: "./allure-report",
  open: true, // Let your finalize script rename & open the single file
  plugins: {
    awesome: {
      options: {
        reportName: reportTitle,
        singleFile: true,
        reportLanguage: "en",
        groupBy: ["parentSuite", "suite", "subSuite"],
      },
    },
  },
};
