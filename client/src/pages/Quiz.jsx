import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useStudy } from "../context/StudyContext";
import QuizCard from "../components/quiz/QuizCard";
import Button from "../components/ui/Button";

function Quiz() {
  const { studyData } = useStudy();
  const navigate = useNavigate();

  // Prevent direct access if quiz is not generated
  if (!studyData.quiz || studyData.quiz.length === 0) {
    return <Navigate to="/dashboard" replace />;
  }

  const quizData = studyData.quiz;

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showExplanation, setShowExplanation] = useState(false);
  

  const handleSelect = (index) => {
    const updated = [...answers];
    updated[currentQuestion] = index;
    setAnswers(updated);


    setShowExplanation(true);
  };

  const nextQuestion = () => {
    setShowExplanation(false);

    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
     const finalScore = answers.reduce((total, answer, index) => {
  return total + (answer === quizData[index].correctAnswer ? 1 : 0);
}, 0);

sessionStorage.setItem(
  "quizResult",
  JSON.stringify({
    topic: studyData.topic,
    score: finalScore,
    totalQuestions: quizData.length,
  })
);

navigate("/results");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-2">
        {studyData.topic} Quiz
      </h1>

      <p className="text-gray-400 mb-8">
        Question {currentQuestion + 1} of {quizData.length}
      </p>

      <QuizCard
        question={quizData[currentQuestion].question}
        options={quizData[currentQuestion].options}
        selectedAnswer={answers[currentQuestion]}
        onSelect={handleSelect}
      />

      {showExplanation && (
        <div className="mt-6 bg-slate-900 p-5 rounded-xl border border-slate-700">
          <h3 className="text-lg font-semibold text-cyan-400 mb-2">
            Explanation
          </h3>

          <p>{quizData[currentQuestion].explanation}</p>
        </div>
      )}

      <div className="mt-8 flex justify-end">
        <Button
          onClick={nextQuestion}
          disabled={!showExplanation}
        >
          {currentQuestion === quizData.length - 1
            ? "Finish Quiz"
            : "Next Question"}
        </Button>
      </div>
    </div>
  );
}

export default Quiz;