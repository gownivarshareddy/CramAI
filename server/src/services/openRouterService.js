const OpenAI = require("openai");

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5173",
    "X-OpenRouter-Title": "CramAI",
  },
});

const generateStudyContent = async (pdfText) => {
  try {
    const prompt = `
You are an AI Exam Preparation Assistant.

Analyze the following study material.

Return ONLY valid JSON.
No markdown.
No explanation.

JSON FORMAT:

{
  "topic": "",
  "summary": [],
  "keyConcepts": [],
  "importantQuestions": [],
  "twoMarkQuestions": [],
  "fiveMarkQuestions": [],
  "flashcards": [
    {
      "question": "",
      "answer": ""
    }
  ],
  "quiz": [
    {
      "question": "",
      "options": [
        "",
        "",
        "",
        ""
      ],
      "answer": "",
      "correctAnswer": ""
    }
  ]
}

RULES:

- Detect the topic automatically.
- Generate exactly 10 summary points.
- Generate exactly 10 key concepts.
- Generate exactly 10 important questions.
- Generate exactly 10 two-mark questions.
- Generate exactly 10 five-mark questions.
- Generate exactly 10 flashcards.
- Generate exactly 10 quiz questions.
- Every quiz question must contain exactly 4 options.
- The answer must exactly match one of the options.
- correctAnswer must exactly match one of the options.
- Keep answers concise and exam-focused.
- Use only information from the supplied study material.
- Return ONLY valid JSON.

STUDY MATERIAL:

${pdfText.substring(0, 15000)}
`;

    const completion =
      await client.chat.completions.create({
        model: "openrouter/free",

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],

        temperature: 0.2,
      });

    let content =
      completion.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error("Empty AI response");
    }

    console.log(
      "========== RAW AI =========="
    );

    console.log(content);

    content = content
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const start =
      content.indexOf("{");

    const end =
      content.lastIndexOf("}");

    if (
      start === -1 ||
      end === -1
    ) {
      throw new Error(
        "Invalid JSON response"
      );
    }

    content =
      content.substring(
        start,
        end + 1
      );

    const result =
      JSON.parse(content);

    return result;
  } catch (error) {
    console.log(
      "OPENROUTER ERROR:",
      error.message
    );

    if (error.response?.data) {
      console.log(
        JSON.stringify(
          error.response.data,
          null,
          2
        )
      );
    }

    throw new Error(
      "Failed to generate AI study content"
    );
  }
};

const askTutor = async (
  topic,
  question
) => {
  try {
    const completion =
      await client.chat.completions.create({
        model: "openrouter/free",

        messages: [
          {
            role: "system",
            content:
              "You are an expert AI Tutor. Explain concepts simply and clearly with examples.",
          },
          {
            role: "user",
            content: `
Topic:
${topic}

Question:
${question}

Give a clear explanation with examples.
`,
          },
        ],

        temperature: 0.5,
      });

    const answer =
      completion
        .choices?.[0]
        ?.message
        ?.content;

    if (!answer) {
      throw new Error(
        "Empty tutor response"
      );
    }

    return answer;
  } catch (error) {
    console.log(
      "TUTOR ERROR:",
      error.message
    );

    if (error.response?.data) {
      console.log(
        JSON.stringify(
          error.response.data,
          null,
          2
        )
      );
    }

    throw new Error(
      "Tutor AI failed"
    );
  }
};

module.exports = {
  generateStudyContent,
  askTutor,
};