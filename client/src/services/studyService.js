export const generateStudyGuide = async (studyData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        topic: studyData.topic,

        summary: [
          `Introduction to ${studyData.topic}`,
          `${studyData.topic} fundamentals`,
          `Important concepts of ${studyData.topic}`,
          `Real-world applications of ${studyData.topic}`,
        ],

        keyConcepts: [
          "Concept 1",
          "Concept 2",
          "Concept 3",
          "Concept 4",
        ],

        flashcards: Array.from(
          { length: studyData.questions },
          (_, index) => ({
            question: `Question ${index + 1} about ${studyData.topic}?`,
            answer: `Answer ${index + 1} about ${studyData.topic}.`,
          })
        ),

        quiz: Array.from(
          { length: studyData.questions },
          (_, index) => ({
            question: `Quiz Question ${index + 1} about ${studyData.topic}?`,
            options: [
              "Option A",
              "Option B",
              "Option C",
              "Option D",
            ],
            correctAnswer: 0,
            explanation: `Explanation for question ${index + 1}.`,
          })
        ),
      });
    }, 2000);
  });
};