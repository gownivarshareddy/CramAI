import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useStudy } from "../context/StudyContext";
import { generateFlashcards } from "../services/studyService";
import Flashcard from "../components/flashcards/Flashcard";
import Button from "../components/ui/Button";

function Flashcards() {
  const { studyData, setStudyData } = useStudy();
  const navigate = useNavigate();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFlashcards = async () => {
      if (!studyData.topic) return;

      try {
        const data = await generateFlashcards(studyData.topic);

        setStudyData((prev) => ({
          ...prev,
          flashcards: data.flashcards,
        }));
      } catch (error) {
        console.error(error);
        alert("Failed to load flashcards");
      } finally {
        setLoading(false);
      }
    };

    if (!studyData.flashcards.length) {
      loadFlashcards();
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
        Generating Flashcards...
      </div>
    );
  }

  if (!studyData.flashcards.length) {
    return <Navigate to="/dashboard" replace />;
  }

  const currentCard = studyData.flashcards[currentIndex];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-2">
        {studyData.topic} Flashcards
      </h1>

      <p className="text-gray-400 mb-8">
        Flashcard {currentIndex + 1} of {studyData.flashcards.length}
      </p>

      <Flashcard
        question={currentCard.question}
        answer={currentCard.answer}
      />

      <div className="flex justify-between mt-8">
        <Button
          type="button"
          onClick={() => setCurrentIndex((prev) => prev - 1)}
          disabled={currentIndex === 0}
        >
          Previous
        </Button>

        {currentIndex === studyData.flashcards.length - 1 ? (
          <Button
            type="button"
            onClick={() => navigate("/quiz")}
          >
            Start Quiz
          </Button>
        ) : (
          <Button
            type="button"
            onClick={() => setCurrentIndex((prev) => prev + 1)}
          >
            Next
          </Button>
        )}
      </div>
    </div>
  );
}

export default Flashcards;