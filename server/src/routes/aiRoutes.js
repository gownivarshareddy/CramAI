const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { summary } = require("../controllers/aiController");

router.post("/summary", protect, summary);

module.exports = router;