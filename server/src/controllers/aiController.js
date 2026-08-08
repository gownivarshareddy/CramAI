const {
  generateStudyContent,
  askTutor,
} = require("../services/geminiService");

// ======================================
// Generate Study Content
// ======================================

const generateStudyContentController = async (req, res) => {
  try {
    const {
      topic,
      difficulty,
      questions,
      flashcardsCount,
    } = req.body;

    if (!topic) {
      return res.status(400).json({
        success: false,
        message: "Topic is required",
      });
    }

    const result = await generateStudyContent(
      topic,
      difficulty || "Easy",
      questions || 10,
      flashcardsCount || 10
    );

    return res.status(200).json({
      success: true,
      topic,
      difficulty: difficulty || "Easy",
      questions: questions || 10,
      flashcardsCount: flashcardsCount || 10,

      summary: result.summary || [],
      keyConcepts: result.keyConcepts || [],
      flashcards: result.flashcards || [],
      quiz: result.quiz || [],
    });
  } catch (error) {
    console.error("Generate Study Content Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate study content",
    });
  }
};

// ======================================
// AI Tutor
// ======================================

const askTutorController = async (req, res) => {
  try {
    const { topic, question } = req.body;

    if (!topic || !question) {
      return res.status(400).json({
        success: false,
        message: "Topic and question are required",
      });
    }

    const answer = await askTutor(topic, question);

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("AI Tutor Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to get AI response",
    });
  }
};

module.exports = {
  generateStudyContent: generateStudyContentController,
  askTutor: askTutorController,
};