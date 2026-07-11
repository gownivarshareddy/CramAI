const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateSummary = async (topic) => {
  const prompt = `
You are an expert teacher.

Generate concise study notes on "${topic}".

Requirements:
- Use simple English.
- Use bullet points.
- Maximum 10 points.
- Suitable for college students.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};


const generateFlashcards = async (topic) => {
  const prompt = `
Generate exactly 10 flashcards for the topic "${topic}".

Return ONLY valid JSON in this format:

[
  {
    "question": "...",
    "answer": "..."
  }
]

Do not include markdown.
Do not include explanations.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return JSON.parse(response.text);

  } catch (error) {
    console.error("Gemini Flashcards Error:", error);
    throw error;
  }
};
const generateQuiz = async (topic) => {
  const prompt = `
Generate exactly 10 multiple-choice questions for the topic "${topic}".

Return ONLY valid JSON.

Format:

[
  {
    "question": "...",
    "options": [
      "...",
      "...",
      "...",
      "..."
    ],
    "correctAnswer": 0,
    "explanation": "..."
  }
]

Rules:
- Exactly 4 options.
- correctAnswer must be 0, 1, 2, or 3.
- No markdown.
- No extra text.
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return JSON.parse(response.text);

  } catch (error) {
    console.error("Gemini Quiz Error:", error);
    throw error;
  }
};
module.exports = {
  generateSummary,
  generateFlashcards,
    generateQuiz,
};