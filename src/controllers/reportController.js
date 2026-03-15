const reportService = require("../services/reportService");

async function getAccessReport(req, res) {
  try {
    const report = await reportService.generateAccessReport();

    res.json({
      organization: process.env.ORG_NAME,
      users: report
    });

  } catch (error) {

  console.error("FULL ERROR:", error.response?.data || error.message);

  res.status(500).json({
    error: "Failed to generate report",
    details: error.response?.data || error.message
  });

}
}

module.exports = {
  getAccessReport
};