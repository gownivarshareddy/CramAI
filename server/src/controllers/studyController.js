const StudySession = require("../models/StudySession");

// ================= Save Study Session =================
const saveSession = async (req, res) => {
  try {
    const { topic, difficulty, score, totalQuestions, percentage } = req.body;

    const session = await StudySession.create({
      user: req.user._id,
      topic,
      difficulty,
      score,
      totalQuestions,
      percentage,
    });

    res.status(201).json({
      success: true,
      session,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= Get Study History =================
const getHistory = async (req, res) => {
  try {
    const history = await StudySession.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ================= Dashboard Statistics =================
const getDashboardStats = async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.user._id,
    });

    const totalSessions = sessions.length;

    const averageAccuracy =
      totalSessions > 0
        ? Math.round(
            sessions.reduce(
              (sum, session) => sum + session.percentage,
              0
            ) / totalSessions
          )
        : 0;

    // Temporary values
    const flashcardsGenerated = totalSessions * 10;
    const quizzesCompleted = totalSessions;
    const currentStreak = totalSessions;

    res.status(200).json({
      success: true,
      stats: {
        totalSessions,
        averageAccuracy,
        flashcardsGenerated,
        quizzesCompleted,
        currentStreak,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  saveSession,
  getHistory,
  getDashboardStats,
};