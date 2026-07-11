const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  saveSession,
  getHistory,
  getDashboardStats,
} = require("../controllers/studyController");

router.post("/", protect, saveSession);

router.get("/history", protect, getHistory);

router.get("/dashboard", protect, getDashboardStats);

module.exports = router;