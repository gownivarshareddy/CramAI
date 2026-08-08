
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Layout from "../components/layout/Layout";

import {
  getStudySessionById,
  deleteStudySession,
} from "../services/studyService";

import {
  FaArrowLeft,
  FaBook,
  FaLayerGroup,
  FaQuestionCircle,
  FaClipboardList,
  FaTrash,
  FaCheckCircle,
} from "react-icons/fa";

function StudySession() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  // =====================================
  // LOAD SESSION
  // =====================================

  useEffect(() => {
    loadSession();
  }, [id]);

  const loadSession = async () => {
    try {
      setLoading(true);

      const data = await getStudySessionById(id);

      console.log("STUDY SESSION RESPONSE:", data);

      if (
        data &&
        data.success &&
        data.session
      ) {
        setSession(data.session);
      } else {
        setSession(null);
      }
    } catch (error) {
      console.error(
        "LOAD SESSION ERROR:",
        error
      );

      setSession(null);
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // DELETE SESSION
  // =====================================

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this study session?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeleting(true);

      await deleteStudySession(id);

      navigate("/history");
    } catch (error) {
      console.error(
        "DELETE SESSION ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete study session"
      );
    } finally {
      setDeleting(false);
    }
  };

  // =====================================
  // LOADING
  // =====================================

  if (loading) {
    return (
      <Layout>
        <div className="text-white text-center py-20 text-xl">
          Loading Study Session...
        </div>
      </Layout>
    );
  }

  // =====================================
  // NOT FOUND
  // =====================================

  if (!session) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto text-center py-20">

          <h1 className="text-3xl font-bold text-white">
            Study Session Not Found
          </h1>

          <p className="text-gray-400 mt-3">
            This study session may have been deleted
            or does not exist.
          </p>

          <button
            onClick={() =>
              navigate("/history")
            }
            className="
              mt-6
              bg-cyan-500
              hover:bg-cyan-600
              text-white
              px-6
              py-3
              rounded-xl
              font-semibold
            "
          >
            Back to History
          </button>

        </div>
      </Layout>
    );
  }

  // =====================================
  // SCORE
  // =====================================

  const score = Number(
    session.percentage ??
      session.score ??
      0
  );

  // =====================================
  // SCORE STATUS
  // =====================================

  const getScoreStatus = () => {
    if (score >= 90) {
      return "Excellent";
    }

    if (score >= 70) {
      return "Good";
    }

    if (score >= 50) {
      return "Average";
    }

    return "Needs Improvement";
  };

  const getStatusColor = () => {
    if (score >= 70) {
      return "text-green-400";
    }

    if (score >= 50) {
      return "text-yellow-400";
    }

    return "text-red-400";
  };

  // =====================================
  // PAGE
  // =====================================

  return (
    <Layout>

      <div className="max-w-6xl mx-auto space-y-8">

        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <div
          className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-8
          "
        >

          <div
            className="
              flex
              flex-col
              md:flex-row
              md:items-center
              md:justify-between
              gap-5
            "
          >

            {/* LEFT */}

            <div>

              <button
                onClick={() =>
                  navigate("/history")
                }
                className="
                  text-gray-400
                  hover:text-white
                  flex
                  items-center
                  gap-2
                  mb-6
                "
              >
                <FaArrowLeft />

                Back to History
              </button>


              <div className="flex items-center gap-3">

                <FaBook
                  className="
                    text-cyan-400
                    text-3xl
                  "
                />

                <h1
                  className="
                    text-3xl
                    md:text-4xl
                    font-bold
                    text-white
                  "
                >
                  {session.topic ||
                    "Study Session"}
                </h1>

              </div>


              <p className="text-gray-400 mt-3">

                {session.createdAt
                  ? new Date(
                      session.createdAt
                    ).toLocaleString()
                  : "Date unavailable"}

              </p>


              <p className="text-cyan-400 mt-2">

                PDF:{" "}

                {session.pdfName ||
                  "Generated Study Session"}

              </p>

            </div>


            {/* DELETE */}

            <button
              onClick={handleDelete}
              disabled={deleting}
              className="
                bg-red-500
                hover:bg-red-600
                disabled:bg-slate-700
                disabled:cursor-not-allowed
                text-white
                px-5
                py-3
                rounded-xl
                flex
                items-center
                justify-center
                gap-2
                font-semibold
              "
            >

              <FaTrash />

              {deleting
                ? "Deleting..."
                : "Delete Session"}

            </button>

          </div>

        </div>


        {/* ================================= */}
        {/* SCORE CARDS */}
        {/* ================================= */}

        <div className="grid md:grid-cols-4 gap-6">

          <StatCard
            title="Score"
            value={`${score}%`}
            color="text-cyan-400"
          />


          <StatCard
            title="Status"
            value={getScoreStatus()}
            color={getStatusColor()}
          />


          <StatCard
            title="Quiz Questions"
            value={
              session.quiz?.length || 0
            }
            color="text-yellow-400"
          />


          <StatCard
            title="Flashcards"
            value={
              session.flashcards?.length || 0
            }
            color="text-green-400"
          />

        </div>


        {/* ================================= */}
        {/* AI SUMMARY */}
        {/* ================================= */}

        <Section
          title="AI Summary"
          icon={<FaBook />}
        >

          {session.summary?.length > 0 ? (

            <div className="space-y-3">

              {session.summary.map(
                (item, index) => (

                  <div
                    key={index}
                    className="
                      bg-slate-800
                      rounded-xl
                      p-4
                      text-gray-200
                    "
                  >

                    <span
                      className="
                        text-cyan-400
                        font-bold
                        mr-2
                      "
                    >
                      {index + 1}.
                    </span>

                    {item}

                  </div>

                )
              )}

            </div>

          ) : (

            <EmptyMessage
              text="No summary available."
            />

          )}

        </Section>


        {/* ================================= */}
        {/* KEY CONCEPTS */}
        {/* ================================= */}

        <Section
          title="Key Concepts"
          icon={<FaLayerGroup />}
        >

          {session.keyConcepts?.length > 0 ? (

            <div
              className="
                grid
                md:grid-cols-2
                gap-4
              "
            >

              {session.keyConcepts.map(
                (item, index) => (

                  <div
                    key={index}
                    className="
                      bg-slate-800
                      rounded-xl
                      p-5
                      text-gray-200
                    "
                  >

                    <span
                      className="
                        text-cyan-400
                        font-bold
                        mr-2
                      "
                    >
                      {index + 1}.
                    </span>

                    {item}

                  </div>

                )
              )}

            </div>

          ) : (

            <EmptyMessage
              text="No key concepts available."
            />

          )}

        </Section>


        {/* ================================= */}
        {/* IMPORTANT QUESTIONS */}
        {/* ================================= */}

        <Section
          title="Important Questions"
          icon={<FaQuestionCircle />}
        >

          {session.importantQuestions?.length > 0 ? (

            <QuestionList
              questions={
                session.importantQuestions
              }
            />

          ) : (

            <EmptyMessage
              text="No important questions available."
            />

          )}

        </Section>


        {/* ================================= */}
        {/* TWO MARK QUESTIONS */}
        {/* ================================= */}

        <Section
          title="2-Mark Questions"
          icon={<FaClipboardList />}
        >

          {session.twoMarkQuestions?.length > 0 ? (

            <QuestionList
              questions={
                session.twoMarkQuestions
              }
            />

          ) : (

            <EmptyMessage
              text="No 2-mark questions available."
            />

          )}

        </Section>


        {/* ================================= */}
        {/* FIVE MARK QUESTIONS */}
        {/* ================================= */}

        <Section
          title="5-Mark Questions"
          icon={<FaClipboardList />}
        >

          {session.fiveMarkQuestions?.length > 0 ? (

            <QuestionList
              questions={
                session.fiveMarkQuestions
              }
            />

          ) : (

            <EmptyMessage
              text="No 5-mark questions available."
            />

          )}

        </Section>


        {/* ================================= */}
        {/* FLASHCARDS */}
        {/* ================================= */}

        <Section
          title="Flashcards"
          icon={<FaLayerGroup />}
        >

          {session.flashcards?.length > 0 ? (

            <div
              className="
                grid
                md:grid-cols-2
                gap-5
              "
            >

              {session.flashcards.map(
                (card, index) => (

                  <div
                    key={index}
                    className="
                      bg-slate-800
                      rounded-2xl
                      p-6
                    "
                  >

                    <p
                      className="
                        text-cyan-400
                        font-bold
                        mb-3
                      "
                    >
                      Card {index + 1}
                    </p>


                    <p
                      className="
                        text-white
                        font-semibold
                      "
                    >
                      Q.{" "}
                      {card.question ||
                        "Question unavailable"}
                    </p>


                    <div
                      className="
                        border-t
                        border-slate-700
                        my-4
                      "
                    />


                    <p className="text-gray-300">

                      A.{" "}

                      {card.answer ||
                        "Answer unavailable"}

                    </p>

                  </div>

                )
              )}

            </div>

          ) : (

            <EmptyMessage
              text="No flashcards available."
            />

          )}

        </Section>


        {/* ================================= */}
        {/* QUIZ */}
        {/* ================================= */}

        <Section
          title="Quiz Questions"
          icon={<FaQuestionCircle />}
        >

          {session.quiz?.length > 0 ? (

            <div className="space-y-5">

              {session.quiz.map(
                (question, index) => {

                  const correctAnswer =
                    question.answer ||
                    question.correctAnswer ||
                    "";

                  return (

                    <div
                      key={index}
                      className="
                        bg-slate-800
                        rounded-2xl
                        p-6
                      "
                    >

                      <p
                        className="
                          text-white
                          font-bold
                          text-lg
                        "
                      >
                        {index + 1}.{" "}
                        {question.question}
                      </p>


                      <div
                        className="
                          mt-4
                          space-y-2
                        "
                      >

                        {question.options?.map(
                          (
                            option,
                            optionIndex
                          ) => (

                            <div
                              key={
                                optionIndex
                              }
                              className={`
                                p-3
                                rounded-lg
                                ${
                                  option ===
                                  correctAnswer
                                    ? "bg-green-500/20 border border-green-500 text-green-400"
                                    : "bg-slate-900 text-gray-300"
                                }
                              `}
                            >

                              {option ===
                                correctAnswer && (

                                <FaCheckCircle
                                  className="
                                    inline
                                    mr-2
                                  "
                                />

                              )}

                              {option}

                            </div>

                          )
                        )}

                      </div>


                      <p
                        className="
                          text-green-400
                          mt-4
                          font-semibold
                        "
                      >
                        Correct Answer:{" "}
                        {correctAnswer ||
                          "Not available"}
                      </p>

                    </div>

                  );
                }
              )}

            </div>

          ) : (

            <EmptyMessage
              text="No quiz available."
            />

          )}

        </Section>


        {/* ================================= */}
        {/* FINAL SCORE */}
        {/* ================================= */}

        <div
          className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-8
            text-center
          "
        >

          <p className="text-gray-400">
            Final Quiz Score
          </p>


          <h2
            className="
              text-6xl
              font-bold
              text-cyan-400
              mt-3
            "
          >
            {score}%
          </h2>


          <p className="text-gray-300 mt-3">
            {getScoreStatus()}
          </p>


          <button
            onClick={() =>
              navigate("/history")
            }
            className="
              mt-6
              bg-cyan-500
              hover:bg-cyan-600
              text-white
              px-6
              py-3
              rounded-xl
              font-semibold
            "
          >
            Back to Study History
          </button>

        </div>

      </div>

    </Layout>
  );
}


// =====================================
// STAT CARD
// =====================================

function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div
      className="
        bg-slate-900
        border
        border-slate-800
        rounded-2xl
        p-6
      "
    >

      <p className="text-gray-400">
        {title}
      </p>

      <h2
        className={`
          text-3xl
          font-bold
          mt-2
          ${color}
        `}
      >
        {value}
      </h2>

    </div>
  );
}


// =====================================
// SECTION
// =====================================

function Section({
  title,
  icon,
  children,
}) {
  return (
    <section
      className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
      "
    >

      <h2
        className="
          text-2xl
          font-bold
          text-cyan-400
          mb-6
          flex
          items-center
          gap-3
        "
      >
        {icon}
        {title}
      </h2>

      {children}

    </section>
  );
}


// =====================================
// QUESTION LIST
// =====================================

function QuestionList({
  questions = [],
}) {
  return (
    <div className="space-y-3">

      {questions.map(
        (question, index) => (

          <div
            key={index}
            className="
              bg-slate-800
              rounded-xl
              p-4
              text-gray-200
            "
          >

            <span
              className="
                text-cyan-400
                font-bold
                mr-2
              "
            >
              {index + 1}.
            </span>

            {question}

          </div>

        )
      )}

    </div>
  );
}


// =====================================
// EMPTY MESSAGE
// =====================================

function EmptyMessage({
  text,
}) {
  return (
    <p className="text-gray-500">
      {text}
    </p>
  );
}


export default StudySession;

