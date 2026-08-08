import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

import {
  FaQuestionCircle,
  FaCheckCircle,
} from "react-icons/fa";

import Layout from "../components/layout/Layout";
import Loader from "../components/ui/Loader";
import QuizCard from "../components/quiz/QuizCard";

import { useStudy } from "../context/StudyContext";

import {
  saveStudySession,
  updateQuizResult,
} from "../services/studyService";

function Quiz() {
  const navigate = useNavigate();

  const {
    studyData,
    setStudyData,
  } = useStudy();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [saving, setSaving] = useState(false);

  if (!studyData || !studyData.topic) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    );
  }

  if (
    !studyData.quiz ||
    studyData.quiz.length === 0
  ) {
    return (
      <Navigate
        to="/summary"
        replace
      />
    );
  }

  const quiz = studyData.quiz;

  const question = quiz[currentQuestion];

  const options = question.options || [];

  const rawCorrectAnswer =
    question.answer ??
    question.correctAnswer;

  const getCorrectAnswer = () => {
    if (
      rawCorrectAnswer === null ||
      rawCorrectAnswer === undefined
    ) {
      return null;
    }

    const answer = String(
      rawCorrectAnswer
    ).trim();

    const upperAnswer =
      answer.toUpperCase();

    const letters = [
      "A",
      "B",
      "C",
      "D",
    ];

    if (
      letters.includes(upperAnswer)
    ) {
      const index =
        letters.indexOf(
          upperAnswer
        );

      return options[index] || answer;
    }

    if (
      /^[0-3]$/.test(answer)
    ) {
      const index =
        Number(answer);

      return options[index] || answer;
    }

    if (
      /^\d+$/.test(answer)
    ) {
      const index =
        Number(answer);

      if (
        index >= 0 &&
        index < options.length
      ) {
        return options[index];
      }
    }

    const matchedOption =
      options.find(
        (option) =>
          String(option)
            .trim()
            .toLowerCase() ===
          answer.toLowerCase()
      );

    if (matchedOption) {
      return matchedOption;
    }

    return answer;
  };

  const correctAnswer =
    getCorrectAnswer();

  const progress =
    ((currentQuestion + 1) /
      quiz.length) *
    100;

  const handleAnswer = (answer) => {
    if (answered) {
      return;
    }

    setSelectedAnswer(answer);
    setAnswered(true);
  };

  const handleNext = async () => {
    if (!selectedAnswer) {
      return;
    }

    const isCorrect =
      String(selectedAnswer)
        .trim()
        .toLowerCase() ===
      String(correctAnswer)
        .trim()
        .toLowerCase();

    const newScore =
      score + (isCorrect ? 1 : 0);

    setScore(newScore);

    if (
      currentQuestion <
      quiz.length - 1
    ) {
      setCurrentQuestion(
        (prev) => prev + 1
      );

      setSelectedAnswer(null);
      setAnswered(false);

      return;
    }

    const percentage =
      Math.round(
        (newScore / quiz.length) *
          100
      );

    console.log(
      "========== QUIZ RESULT =========="
    );

    console.log(
      "Score:",
      newScore
    );

    console.log(
      "Total:",
      quiz.length
    );

    console.log(
      "Percentage:",
      percentage
    );

    try {
      setSaving(true);

      if (studyData.sessionId) {
        const response =
          await updateQuizResult(
            studyData.sessionId,
            {
              score: newScore,
              totalQuestions:
                quiz.length,
              percentage,
            }
          );

        console.log(
          "QUIZ RESULT UPDATED:",
          response
        );
      } else {
        const response =
          await saveStudySession({
            topic:
              studyData.topic,

            pdfName:
              studyData.pdfName ||
              "Study Session",

            summary:
              studyData.summary || [],

            keyConcepts:
              studyData.keyConcepts ||
              [],

            importantQuestions:
              studyData.importantQuestions ||
              [],

            twoMarkQuestions:
              studyData.twoMarkQuestions ||
              [],

            fiveMarkQuestions:
              studyData.fiveMarkQuestions ||
              [],

            flashcards:
              studyData.flashcards ||
              [],

            quiz:
              studyData.quiz || [],

            score:
              newScore,

            totalQuestions:
              quiz.length,

            percentage,
          });

        console.log(
          "NEW SESSION CREATED:",
          response
        );

        if (response.session) {
          setStudyData({
            ...studyData,

            sessionId:
              response.session._id,
          });
        }
      }

      navigate(
        "/results",
        {
          state: {
            score: newScore,
            total: quiz.length,
            percentage,
          },
        }
      );
    } catch (error) {
      console.error(
        "SAVE RESULT ERROR:",
        error
      );
    } finally {
      setSaving(false);
    }
  };

  if (saving) {
    return (
      <Loader
        text="Saving Result..."
      />
    );
  }

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">

        <div className="flex items-center gap-3 mb-6">

          <FaQuestionCircle
            className="
              text-cyan-400
              text-3xl
            "
          />

          <h1 className="
            text-4xl
            font-bold
            text-white
          ">
            {studyData.topic} Quiz
          </h1>

        </div>

        <div className="
          h-3
          bg-slate-800
          rounded-full
          mb-8
        ">

          <div
            className="
              h-full
              bg-cyan-400
              rounded-full
            "
            style={{
              width: `${progress}%`,
            }}
          />

        </div>

        <div className="
          flex
          justify-between
          text-gray-300
          mb-8
        ">

          <span>
            Question{" "}
            {currentQuestion + 1}
            {" "}of{" "}
            {quiz.length}
          </span>

          <span className="
            flex
            items-center
            gap-2
          ">

            <FaCheckCircle
              className="
                text-green-400
              "
            />

            Score: {score}

          </span>

        </div>

        <QuizCard
          question={
            question.question
          }

          options={options}

          correctAnswer={
            correctAnswer
          }

          selectedAnswer={
            selectedAnswer
          }

          answered={
            answered
          }

          onSelect={
            handleAnswer
          }
        />

        {answered && (
          <button
            onClick={handleNext}
            className="
              mt-6
              bg-cyan-500
              hover:bg-cyan-600
              text-white
              px-6
              py-3
              rounded-xl
              font-semibolds
            "
          >
            {
              currentQuestion ===
              quiz.length - 1
                ? "Finish Quiz"
                : "Next Question"
            }
          </button>
        )}

      </div>
    </Layout>
  );
}

export default Quiz;