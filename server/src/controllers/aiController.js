const {
  generateSummary,
  generateFlashcards,
  generateQuiz,
} = require("../services/geminiService");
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
const flashcards = async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const result = await generateFlashcards(topic);

    res.status(200).json({
      success: true,
      flashcards: result,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const quiz = async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const result = await generateQuiz(topic);

    res.status(200).json({
      success: true,
      quiz: result,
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
  flashcards,
  quiz,
};