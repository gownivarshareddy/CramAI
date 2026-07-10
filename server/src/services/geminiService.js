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

module.exports = {
  generateSummary,
};