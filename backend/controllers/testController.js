const path = require("path");
const { runApiSuite } = require("../tests/runApiSuite");

const renderDashboard = (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "test-dashboard.html"));
};

const runApiTests = async (req, res, next) => {
  try {
    const results = await runApiSuite(req.app);
    const summary = Object.fromEntries(
      Object.entries(results).map(([key, value]) => [key, value.passed ? "passed" : value.details || "failed"])
    );

    res.status(200).json({
      success: true,
      summary,
      results,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  renderDashboard,
  runApiTests,
};
