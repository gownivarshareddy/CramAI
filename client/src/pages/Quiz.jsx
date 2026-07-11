import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useStudy } from "../context/StudyContext";
import {
  generateQuiz,
  saveStudySession,
} from "../services/studyService";
import QuizCard from "../components/quiz/QuizCard";
import Button from "../components/ui/Button";

function Quiz() {
  const { studyData, setStudyData } = useStudy();
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const data = await generateQuiz(studyData.topic);

        setStudyData((prev) => ({
          ...prev,
          quiz: data.quiz,
        }));
      } catch (error) {
        console.error(error);
        alert("Failed to load quiz");
      } finally {
        setLoading(false);
      }
    };

    if (!studyData.topic) return;

    if (studyData.quiz.length === 0) {
      loadQuiz();
    } else {
      setLoading(false);
    }
  }, []);

  if (!studyData.topic) {
    return <Navigate to="/dashboard" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-2xl">
        Loading Quiz...
      </div>
    );
  }

  const question = studyData.quiz[currentQuestion];

  const handleAnswer = async (selected) => {
    let finalScore = score;

    if (selected === question.correctAnswer) {
      finalScore = score + 1;
      setScore(finalScore);
    }

    if (currentQuestion === studyData.quiz.length - 1) {
      const percentage = Math.round(
        (finalScore / studyData.quiz.length) * 100
      );

      try {
        // Save study session to MongoDB
        await saveStudySession({
          topic: studyData.topic,
          difficulty: studyData.difficulty,
          score: finalScore,
          totalQuestions: studyData.quiz.length,
          percentage,
        });

        // Navigate to Results page
        navigate("/results", {
          state: {
            score: finalScore,
            total: studyData.quiz.length,
          },
        });
      } catch (error) {
        console.error(error);
        alert("Failed to save study session.");
      }
    } else {
      setCurrentQuestion((prev) => prev + 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold mb-2">
        {studyData.topic} Quiz
      </h1>

      <p className="text-gray-400 mb-8">
        Question {currentQuestion + 1} of {studyData.quiz.length}
      </p>

      <QuizCard
        question={question}
        onAnswer={handleAnswer}
      />

      <div className="mt-8">
        <Button
          type="button"
          onClick={() => navigate("/dashboard")}
        >
          Cancel Quiz
        </Button>
      </div>

    </div>
  );
}

export default Quiz;