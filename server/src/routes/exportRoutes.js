const express = require("express");

const router = express.Router();


const { protect } = require("../middleware/authMiddleware");


const {
    exportStudyPDF
} = require("../controllers/exportController");



// Export Study PDF

router.get(
    "/:id",
    protect,
    exportStudyPDF
);



module.exports = router;