
// =====================================
// Load Environment Variables
// =====================================

require("dotenv").config();


// =====================================
// Imports
// =====================================

const app = require("./app");
const connectDB = require("./config/db");


// =====================================
// Environment Check
// =====================================

console.log(
  "================================="
);

console.log(
  "OpenRouter Key Loaded:",
  !!process.env.OPENROUTER_API_KEY
);

console.log(
  "MongoDB URL Loaded:",
  !!process.env.MONGO_URI
);

console.log(
  "================================="
);


// =====================================
// Port
// =====================================

const PORT =
  process.env.PORT || 5000;


// =====================================
// Start Server
// =====================================

const startServer = async () => {
  try {

    // ===============================
    // Connect Database
    // ===============================

    await connectDB();


    // ===============================
    // Start API Server
    // ===============================

    const server = app.listen(
      PORT,
      () => {

        console.log(
          "================================="
        );

        console.log(
          "🚀 CramAI Backend Started"
        );

        console.log(
          `Server running on http://localhost:${PORT}`
        );

        console.log(
          "================================="
        );

      }
    );


    // ===============================
    // Graceful Shutdown
    // ===============================

    process.on(
      "SIGTERM",
      () => {

        console.log(
          "SIGTERM received. Closing server..."
        );

        server.close(() => {

          console.log(
            "Server closed"
          );

          process.exit(0);

        });

      }
    );


    process.on(
      "SIGINT",
      () => {

        console.log(
          "SIGINT received. Closing server..."
        );

        server.close(() => {

          console.log(
            "Server closed"
          );

          process.exit(0);

        });

      }
    );

  } catch (error) {

    console.error(
      "❌ Server failed to start:",
      error.message
    );

    process.exit(1);

  }
};


// =====================================
// Run Server
// =====================================

startServer();

