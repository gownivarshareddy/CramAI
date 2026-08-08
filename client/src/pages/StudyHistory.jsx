
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Layout from "../components/layout/Layout";

import {
  getStudyHistory,
  deleteStudySession,
} from "../services/studyService";

function StudyHistory() {
  const navigate = useNavigate();

  const [history, setHistory] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // =====================================
  // Load History
  // =====================================

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      setLoading(true);

      const data = await getStudyHistory();

      console.log("HISTORY RESPONSE:", data);

      if (data?.success) {
        setHistory(data.history || []);
      } else {
        setHistory([]);
      }
    } catch (error) {
      console.error("History Error:", error);
      setHistory([]);
    } finally {
      setLoading(false);
    }
  };

  // =====================================
  // Delete Session
  // =====================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this study session?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteStudySession(id);

      setHistory((prev) =>
        prev.filter(
          (session) =>
            session._id !== id &&
            session.id !== id
        )
      );
    } catch (error) {
      console.error("Delete Error:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete study session"
      );
    }
  };

  // =====================================
  // Open PDF
  // =====================================

  const openPDF = (session) => {
    if (!session.pdfUrl && !session.pdfPath) {
      alert(
        "This study session does not have a saved PDF."
      );

      return;
    }

    let pdfUrl =
      session.pdfUrl ||
      session.pdfPath;

    // If backend returns only /uploads/...
    if (pdfUrl.startsWith("/")) {
      pdfUrl =
        `http://localhost:5000${pdfUrl}`;
    }

    // If backend returns a filename only
    if (
      !pdfUrl.startsWith("http://") &&
      !pdfUrl.startsWith("https://")
    ) {
      pdfUrl =
        `http://localhost:5000/uploads/pdfs/${pdfUrl}`;
    }

    console.log("OPENING PDF:", pdfUrl);

    window.open(
      pdfUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // =====================================
  // Search
  // =====================================

  const filteredHistory = history.filter(
    (session) =>
      session.topic
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  // =====================================
  // Loading
  // =====================================

  if (loading) {
    return (
      <Layout>
        <div className="text-white text-center py-20 text-xl">
          Loading History...
        </div>
      </Layout>
    );
  }

  // =====================================
  // UI
  // =====================================

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">

        {/* ================================= */}
        {/* HEADER */}
        {/* ================================= */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-white">
            Study History
          </h1>

          <p className="text-gray-400 mt-2">
            View your previous AI study sessions.
          </p>

        </div>


        {/* ================================= */}
        {/* SEARCH */}
        {/* ================================= */}

        <div className="mb-8">

          <input
            type="text"
            placeholder="Search topic..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              bg-slate-900
              border
              border-slate-700
              rounded-xl
              px-5
              py-3
              text-white
              outline-none
              focus:border-cyan-400
            "
          />

        </div>


        {/* ================================= */}
        {/* EMPTY STATE */}
        {/* ================================= */}

        {filteredHistory.length === 0 ? (

          <div
            className="
              bg-slate-900
              border
              border-slate-800
              rounded-2xl
              p-10
              text-center
            "
          >

            <p className="text-gray-400">
              No study sessions found.
            </p>

          </div>

        ) : (

          /* ================================= */
          /* HISTORY LIST */
          /* ================================= */

          <div className="space-y-5">

            {filteredHistory.map((session) => (

              <div
                key={
                  session._id ||
                  session.id
                }
                className="
                  bg-slate-900
                  border
                  border-slate-800
                  rounded-2xl
                  p-6
                "
              >

                {/* ================================= */}
                {/* SESSION INFORMATION */}
                {/* ================================= */}

                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5">

                  <div>

                    <h2 className="text-xl font-bold text-white">
                      {session.topic ||
                        "Study Session"}
                    </h2>


                    {session.pdfName && (

                      <p className="text-gray-400 mt-2">
                        PDF:{" "}
                        {session.pdfName}
                      </p>

                    )}


                    <p className="text-gray-500 text-sm mt-2">

                      {session.createdAt
                        ? new Date(
                            session.createdAt
                          ).toLocaleDateString()
                        : "Date unavailable"}

                    </p>

                  </div>


                  {/* ================================= */}
                  {/* SCORE */}
                  {/* ================================= */}

                  <div className="text-right">

                    <p className="text-gray-400 text-sm">
                      Score
                    </p>

                    <p className="text-3xl font-bold text-cyan-400">
                      {session.percentage ??
                        session.score ??
                        0}
                      %
                    </p>

                  </div>

                </div>


                {/* ================================= */}
                {/* ACTION BUTTONS */}
                {/* ================================= */}

                <div className="flex flex-wrap gap-3 mt-6">

                  {/* View PDF */}

                  {session.pdfName && (

                    <button
                      onClick={() =>
                        openPDF(session)
                      }
                      disabled={
                        !session.pdfUrl &&
                        !session.pdfPath
                      }
                      className="
                        bg-green-500
                        hover:bg-green-600
                        disabled:bg-slate-700
                        disabled:cursor-not-allowed
                        text-white
                        px-5
                        py-2
                        rounded-xl
                        font-semibold
                      "
                    >
                      View PDF
                    </button>

                  )}


                  {/* Open Session */}

                  <button
                    onClick={() =>
                      navigate(
                        `/study-session/${
                          session._id ||
                          session.id
                        }`
                      )
                    }
                    className="
                      bg-cyan-500
                      hover:bg-cyan-600
                      text-white
                      px-5
                      py-2
                      rounded-xl
                      font-semibold
                    "
                  >
                    Open
                  </button>


                  {/* Delete */}

                  <button
                    onClick={() =>
                      handleDelete(
                        session._id ||
                          session.id
                      )
                    }
                    className="
                      bg-red-500
                      hover:bg-red-600
                      text-white
                      px-5
                      py-2
                      rounded-xl
                      font-semibold
                    "
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>
    </Layout>
  );
}

export default StudyHistory;

