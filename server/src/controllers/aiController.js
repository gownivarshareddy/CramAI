const { generateSummary } = require("../services/geminiService");

const summary = async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const result = await generateSummary(topic);

    res.status(200).json({
      success: true,
      summary: result,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  summary,
};