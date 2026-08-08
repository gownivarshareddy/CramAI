const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");


const {

  saveStudySession,

  updateQuizResult,

  getDashboardStats,

  getStudyHistory,

  deleteStudySession,

  getStudySessionById,

} = require("../controllers/studyController");





// =====================================
// Save Study Session
// POST /api/study/save-session
// =====================================

router.post(

  "/save-session",

  protect,

  saveStudySession

);









// =====================================
// Update Quiz Result
// PUT /api/study/history/:id/result
// =====================================

router.put(

  "/history/:id/result",

  protect,

  updateQuizResult

);









// =====================================
// Dashboard Statistics
// GET /api/study/dashboard-stats
// =====================================

router.get(

  "/dashboard-stats",

  protect,

  getDashboardStats

);









// =====================================
// Get Study History
// GET /api/study/history
// =====================================

router.get(

  "/history",

  protect,

  getStudyHistory

);









// =====================================
// Get Single Study Session
// GET /api/study/history/:id
// =====================================

router.get(

  "/history/:id",

  protect,

  getStudySessionById

);









// =====================================
// Delete Study Session
// DELETE /api/study/history/:id
// =====================================

router.delete(

  "/history/:id",

  protect,

  deleteStudySession

);








module.exports = router;