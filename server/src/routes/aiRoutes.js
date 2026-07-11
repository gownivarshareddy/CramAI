const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  summary,
  flashcards,
  quiz,
} = require("../controllers/aiController");

router.post("/summary", protect, summary);

router.post("/flashcards", protect, flashcards);

router.post("/quiz", protect, quiz);

module.exports = router;