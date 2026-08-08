import API from "../api/axios";


// =====================================
// Generate AI Study Content
// =====================================

export const generateStudyContent = async (
  topic,
  difficulty,
  questions,
  flashcardsCount
) => {

  const response = await API.post(
    "/ai/study-content",
    {
      topic,
      difficulty,
      questions,
      flashcardsCount,
    }
  );

  return response.data;

};





// =====================================
// AI Tutor
// =====================================

export const askTutor = async (
  topic,
  question
) => {

  const response = await API.post(
    "/ai/tutor",
    {
      topic,
      question,
    }
  );

  return response.data;

};








// =====================================
// Save Study Session
// =====================================

export const saveStudySession = async (
  sessionData
) => {

  const response = await API.post(
    "/study/save-session",
    sessionData
  );

  return response.data;

};








// =====================================
// Update Quiz Result
// PUT /api/study/history/:id/result
// =====================================

export const updateQuizResult = async (
  id,
  result
) => {

  const response = await API.put(
    `/study/history/${id}/result`,
    result
  );

  return response.data;

};








// =====================================
// Get Dashboard Statistics
// =====================================

export const getDashboardStats = async () => {

  const response = await API.get(
    "/study/dashboard-stats"
  );

  return response.data;

};









// =====================================
// Get Study History
// =====================================

export const getStudyHistory = async () => {

  const response = await API.get(
    "/study/history"
  );

  return response.data;

};









// =====================================
// Get Single Study Session By ID
// =====================================

export const getStudySessionById = async (
  id
) => {

  const response = await API.get(
    `/study/history/${id}`
  );

  return response.data;

};









// =====================================
// Delete Study Session
// =====================================

export const deleteStudySession = async (
  id
) => {

  const response = await API.delete(
    `/study/history/${id}`
  );

  return response.data;

};