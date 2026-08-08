const express = require("express");

const router = express.Router();

const {
  generateStudyContent,
  askTutor,
} = require("../controllers/aiController");

const { protect } = require("../middleware/authMiddleware");

router.post("/study-content", protect, generateStudyContent);

router.post("/tutor", protect, askTutor);

module.exports = router;