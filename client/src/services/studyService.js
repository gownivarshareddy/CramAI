import API from "../api/axios";

// Generate AI Summary
export const generateSummary = async (topic) => {
  const response = await API.post("/ai/summary", {
    topic,
  });

  return response.data;
};

// Generate AI Flashcards
export const generateFlashcards = async (topic) => {
  const response = await API.post("/ai/flashcards", {
    topic,
  });

  return response.data;
};

// Generate AI Quiz
export const generateQuiz = async (topic) => {
  const response = await API.post("/ai/quiz", {
    topic,
  });

  return response.data;
};

// Save Study Session
export const saveStudySession = async (data) => {
  const response = await API.post("/study", data);

  return response.data;
};

// Get Study History
export const getStudyHistory = async () => {
  const response = await API.get("/study/history");

  return response.data;
};

// ⭐ Get Dashboard Statistics
export const getDashboardStats = async () => {
  const response = await API.get("/study/dashboard");

  return response.data;
};