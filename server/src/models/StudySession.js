
const mongoose = require("mongoose");

const StudySessionSchema = new mongoose.Schema(
  {
    // ===============================
    // User
    // ===============================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // ===============================
    // PDF Details
    // ===============================

    pdfName: {
      type: String,
      default: "",
      trim: true,
    },

    // Actual uploaded PDF location
    pdfPath: {
      type: String,
      default: "",
      trim: true,
    },

    // ===============================
    // Study Information
    // ===============================

    topic: {
      type: String,
      required: true,
      trim: true,
    },

    difficulty: {
      type: String,
      default: "Easy",
    },

    questions: {
      type: Number,
      default: 10,
    },

    flashcardsCount: {
      type: Number,
      default: 10,
    },

    // ===============================
    // AI Generated Content
    // ===============================

    summary: [
      {
        type: String,
        trim: true,
      },
    ],

    keyConcepts: [
      {
        type: String,
        trim: true,
      },
    ],

    importantQuestions: [
      {
        type: String,
        trim: true,
      },
    ],

    twoMarkQuestions: [
      {
        type: String,
        trim: true,
      },
    ],

    fiveMarkQuestions: [
      {
        type: String,
        trim: true,
      },
    ],

    // ===============================
    // Flashcards
    // ===============================

    flashcards: [
      {
        question: {
          type: String,
          default: "",
        },

        answer: {
          type: String,
          default: "",
        },
      },
    ],

    // ===============================
    // Quiz
    // ===============================

    quiz: [
      {
        question: {
          type: String,
          default: "",
        },

        options: {
          type: [String],
          default: [],
        },

        answer: {
          type: String,
          default: "",
        },

        correctAnswer: {
          type: String,
          default: "",
        },
      },
    ],

    // ===============================
    // Quiz Result
    // ===============================

    score: {
      type: Number,
      default: 0,
    },

    totalQuestions: {
      type: Number,
      default: 0,
    },

    percentage: {
      type: Number,
      default: 0,
    },
  },

  {
    timestamps: true,
  }
);

// ===============================
// Faster Dashboard / History Queries
// ===============================

StudySessionSchema.index({
  user: 1,
  createdAt: -1,
});

module.exports = mongoose.model(
  "StudySession",
  StudySessionSchema
);

