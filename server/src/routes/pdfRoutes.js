const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const { protect } = require("../middleware/authMiddleware");

const pdfController = require("../controllers/pdfController");

router.post(
  "/upload",
  protect,
  upload.single("pdf"),
  pdfController.uploadPDF
);

module.exports = router;