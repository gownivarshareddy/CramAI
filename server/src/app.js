
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const path = require("path");

// ===============================
// Routes
// ===============================

const authRoutes =
  require("./routes/authRoutes");

const aiRoutes =
  require("./routes/aiRoutes");

const studyRoutes =
  require("./routes/studyRoutes");

const pdfRoutes =
  require("./routes/pdfRoutes");


// ===============================
// App
// ===============================

const app = express();


// ===============================
// Security Middleware
// ===============================

app.use(
  helmet()
);


// ===============================
// CORS
// ===============================

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",

    credentials: true,
  })
);


// ===============================
// Body Parser
// ===============================

app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb",
  })
);


// ===============================
// Uploaded PDF Files
// ===============================

app.use(
  "/uploads",
  express.static(
    path.join(__dirname, "uploads")
  )
);


// ===============================
// Health Check
// ===============================

app.get("/", (req, res) => {

  res.status(200).json({
    success: true,

    message:
      "🚀 CramAI Backend is running!",
  });

});


// ===============================
// API Routes
// ===============================

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api/ai",
  aiRoutes
);

app.use(
  "/api/study",
  studyRoutes
);

app.use(
  "/api/pdf",
  pdfRoutes
);


// ===============================
// 404 Handler
// ===============================

app.use(
  (req, res) => {

    res.status(404).json({

      success: false,

      message:
        `Route ${req.originalUrl} not found`,

    });

  }
);


// ===============================
// Global Error Handler
// ===============================

app.use(
  (err, req, res, next) => {

    console.log(
      "SERVER ERROR:",
      err
    );


    // ===============================
    // Multer Error
    // ===============================

    if (err.name === "MulterError") {

      return res.status(400).json({

        success: false,

        message:
          err.message,

      });

    }


    // ===============================
    // File Filter Error
    // ===============================

    if (
      err.message ===
      "Only PDF files are allowed"
    ) {

      return res.status(400).json({

        success: false,

        message:
          err.message,

      });

    }


    // ===============================
    // General Error
    // ===============================

    res.status(500).json({

      success: false,

      message:
        err.message ||
        "Internal Server Error",

    });

  }
);


// ===============================
// Export
// ===============================

module.exports = app;

