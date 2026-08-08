import API from "../api/axios";



// =====================================
// Generate AI Study Content
// POST /api/ai/study-content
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
// POST /api/ai/tutor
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
// POST /api/study/save-session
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
  resultData
) => {


  const response = await API.put(

    `/study/history/${id}/result`,

    resultData

  );


  return response.data;

};









// =====================================
// Get Dashboard Statistics
// GET /api/study/dashboard-stats
// =====================================

export const getDashboardStats = async () => {


  const response = await API.get(

    "/study/dashboard-stats"

  );


  return response.data;

};









// =====================================
// Get Study History
// GET /api/study/history
// =====================================

export const getStudyHistory = async () => {


  const response = await API.get(

    "/study/history"

  );


  return response.data;

};









// =====================================
// Get Single Study Session
// GET /api/study/history/:id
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
// DELETE /api/study/history/:id
// =====================================

export const deleteStudySession = async (
  id
) => {


  const response = await API.delete(

    `/study/history/${id}`

  );


  return response.data;

};