const StudySession = require("../models/StudySession");

exports.saveStudySession = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const session = await StudySession.create({
      user: req.user.id,
      ...req.body,
    });

    res.status(201).json({
      success: true,
      message: "Study session saved",
      session,
    });
  } catch (error) {
    console.log("SAVE SESSION ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.updateQuizResult = async (req, res) => {
  try {
    const {
      score,
      totalQuestions,
      percentage,
    } = req.body;

    if (
      score === undefined ||
      totalQuestions === undefined ||
      percentage === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Score, totalQuestions and percentage are required",
      });
    }

    const session = await StudySession.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        score: Number(score),
        totalQuestions: Number(totalQuestions),
        percentage: Number(percentage),
      },
      {
        new: true,
      }
    );

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Quiz result updated",
      session,
    });
  } catch (error) {
    console.log("UPDATE RESULT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getDashboardStats = async (req, res) => {
  try {
    const sessions = await StudySession.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    const totalSessions = sessions.length;

    const totalQuizzes = sessions.filter(
      (session) =>
        session.quiz &&
        session.quiz.length > 0
    ).length;

    const completedSessions = sessions.filter(
      (session) =>
        session.totalQuestions > 0
    );

    let averageScore = 0;

    if (completedSessions.length > 0) {
      averageScore = Math.round(
        completedSessions.reduce(
          (sum, session) =>
            sum + (session.percentage || 0),
          0
        ) / completedSessions.length
      );
    }

    const totalQuestions = sessions.reduce(
      (sum, session) =>
        sum + (session.totalQuestions || 0),
      0
    );

    const studyDays = [
      ...new Set(
        sessions.map(
          (session) =>
            new Date(
              session.createdAt
            ).toDateString()
        )
      ),
    ].length;

    const scoreHistory = sessions
      .slice(0, 10)
      .reverse()
      .map((session) => ({
        topic: session.topic,
        score: session.percentage || 0,
        date: session.createdAt,
      }));

    const recentSessions = sessions
      .slice(0, 5)
      .map((session) => ({
        id: session._id,
        topic: session.topic,
        score: session.score || 0,
        percentage: session.percentage || 0,
        totalQuestions:
          session.totalQuestions || 0,
        pdfName:
          session.pdfName || "Study Session",
        date: session.createdAt,
      }));

    res.status(200).json({
      success: true,
      stats: {
        totalSessions,
        totalQuizzes,
        averageScore,
        totalQuestions,
        studyDays,
        scoreHistory,
        recentSessions,
      },
    });
  } catch (error) {
    console.log("DASHBOARD ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getStudyHistory = async (req, res) => {
  try {
    const history = await StudySession.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      history,
    });
  } catch (error) {
    console.log("HISTORY ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.deleteStudySession = async (req, res) => {
  try {
    const deletedSession =
      await StudySession.findOneAndDelete({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!deletedSession) {
      return res.status(404).json({
        success: false,
        message: "Study session not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Study session deleted",
    });
  } catch (error) {
    console.log("DELETE ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getStudySessionById = async (req, res) => {
  try {
    const session =
      await StudySession.findOne({
        _id: req.params.id,
        user: req.user.id,
      });

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Study session not found",
      });
    }

    res.status(200).json({
      success: true,
      session,
    });
  } catch (error) {
    console.log("GET SESSION ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};