const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes");
const studyRoutes = require("./routes/studyRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/study", studyRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 CramAI Backend is running!",
  });
});

module.exports = app;