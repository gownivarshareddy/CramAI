const OpenAI = require("openai");


const client = new OpenAI({

  baseURL: "https://openrouter.ai/api/v1",

  apiKey: process.env.OPENROUTER_API_KEY,

});




// ===============================
// Generate AI Response
// ===============================
async function generateAIResponse(prompt) {

  try {


    const completion =
      await client.chat.completions.create({

        model:
           "meta-llama/llama-3.1-8b-instruct",


        messages: [

          {

            role: "user",

            content: prompt,

          },

        ],


        temperature: 0.3,


      });





    const response =
      completion.choices?.[0]?.message?.content;



    console.log(
      "\n========== RAW AI RESPONSE ==========\n"
    );


    console.log(response);


    console.log(
      "\n=====================================\n"
    );



    if (!response) {

      throw new Error(
        "Empty AI response"
      );

    }



    return response;



  }

  catch(error) {


    console.error(

      "OpenRouter Error:",

      error.response?.data ||
      error.message

    );


    throw error;

  }

}









// ===============================
// Generate Study Content
// ===============================
const generateStudyContent = async (

  topic,

  difficulty = "Easy",

  questions = 10,

  flashcardsCount = 10

) => {



const prompt = `

You are an AI Study Assistant.

Generate a study guide.

Topic:
${topic}

Difficulty:
${difficulty}



IMPORTANT:

Return ONLY valid JSON.

Do not add markdown.

Do not add explanations.

Do not add text before JSON.



Return exactly this format:



{
  "summary": [
    "point 1",
    "point 2"
  ],

  "keyConcepts": [
    "concept 1"
  ],

  "flashcards": [
    {
      "question": "question",
      "answer": "answer"
    }
  ],

  "quiz": [
    {
      "question": "question",
      "options": [
        "option1",
        "option2",
        "option3",
        "option4"
      ],
      "answer": "correct option"
    }
  ]
}



Rules:

1. Summary must contain exactly 8 items.

2. keyConcepts must contain exactly 5 items.

3. Generate exactly ${flashcardsCount} flashcards.

4. Generate exactly ${questions} quiz questions.

5. Every quiz must contain exactly 4 options.

6. Answer must exactly match one option.

7. Output must start with {

8. Output must end with }



`;





try {


  const response =
    await generateAIResponse(prompt);



  let cleanJSON =
    response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();




  const start =
    cleanJSON.indexOf("{");


  const end =
    cleanJSON.lastIndexOf("}");



  if (
    start === -1 ||
    end === -1
  ) {


    console.log(
      "INVALID AI OUTPUT:",
      cleanJSON
    );


    throw new Error(
      "No JSON object found in AI response."
    );

  }




  cleanJSON =
    cleanJSON.substring(
      start,
      end + 1
    );





  console.log(
    "\n========== EXTRACTED JSON ==========\n"
  );


  console.log(cleanJSON);


  console.log(
    "\n====================================\n"
  );




  return JSON.parse(cleanJSON);



}

catch(error){


  console.error(
    "Study Generation Error:",
    error
  );


  throw new Error(
    "Failed to generate AI content"
  );


}



};









// ===============================
// AI Tutor
// ===============================
const askTutor = async (

  topic,

  question

)=>{


const prompt = `

You are an AI Tutor.



Topic:

${topic}



Question:

${question}



Explain clearly with examples.

`;



return await generateAIResponse(prompt);



};







module.exports = {


  generateStudyContent,


  askTutor,


};