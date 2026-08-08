
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Layout from "../components/layout/Layout";

import {
  FaFilePdf,
  FaEye,
  FaTrash,
  FaBook,
} from "react-icons/fa";

import {
  getStudyHistory,
  deleteStudySession,
} from "../services/studyService";


function History() {

  const navigate = useNavigate();

  const [sessions, setSessions] = useState([]);

  const [loading, setLoading] =
    useState(true);

  const [deletingId, setDeletingId] =
    useState(null);


  useEffect(() => {

    loadHistory();

  }, []);


  const loadHistory = async () => {

    try {

      setLoading(true);

      const data =
        await getStudyHistory();

      console.log(
        "HISTORY RESPONSE:",
        data
      );


      if (
        data &&
        data.success
      ) {

        setSessions(
          data.sessions || []
        );

      } else {

        setSessions([]);

      }

    } catch (error) {

      console.error(
        "HISTORY ERROR:",
        error
      );

      setSessions([]);

    } finally {

      setLoading(false);

    }

  };


  const handleDelete = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this study session?"
      );


    if (!confirmDelete) {
      return;
    }


    try {

      setDeletingId(id);


      await deleteStudySession(id);


      setSessions((prev) =>
        prev.filter(
          (session) =>
            (session._id || session.id) !== id
        )
      );


    } catch (error) {

      console.error(
        "DELETE ERROR:",
        error
      );

      alert(
        error.response?.data?.message ||
        "Failed to delete session"
      );

    } finally {

      setDeletingId(null);

    }

  };


  const handleViewPDF = (session) => {

    if (!session.pdfPath) {

      alert(
        "PDF is not available for this session."
      );

      return;

    }


    const pdfUrl =
      `http://localhost:5000${session.pdfPath}`;


    window.open(
      pdfUrl,
      "_blank",
      "noopener,noreferrer"
    );

  };


  if (loading) {

    return (

      <Layout>

        <div className="text-white text-center py-20">

          Loading Study History...

        </div>

      </Layout>

    );

  }


  return (

    <Layout>

      <div className="max-w-6xl mx-auto">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="mb-8">

          <h1 className="text-4xl font-bold text-white">

            Study History

          </h1>

          <p className="text-gray-400 mt-2">

            View your previous study sessions and PDFs.

          </p>

        </div>


        {/* ========================= */}
        {/* EMPTY */}
        {/* ========================= */}

        {sessions.length === 0 ? (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">

            <FaBook className="text-cyan-400 text-5xl mx-auto mb-5" />

            <h2 className="text-2xl font-bold text-white">

              No Study Sessions

            </h2>

            <p className="text-gray-400 mt-2">

              Upload a PDF to create your first study session.

            </p>

            <button
              onClick={() =>
                navigate("/upload")
              }
              className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-xl font-semibold"
            >

              Upload PDF

            </button>

          </div>

        ) : (

          <div className="space-y-5">

            {sessions.map((session) => {

              const sessionId =
                session._id ||
                session.id;

              const score =
                Number(
                  session.percentage ??
                  session.score ??
                  0
                );


              return (

                <div
                  key={sessionId}
                  className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
                >

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

                    {/* ========================= */}
                    {/* SESSION INFORMATION */}
                    {/* ========================= */}

                    <div>

                      <h2 className="text-2xl font-bold text-white">

                        {session.topic ||
                          "Study Session"}

                      </h2>


                      {session.pdfName && (

                        <p className="text-gray-400 mt-2 flex items-center gap-2">

                          <FaFilePdf className="text-red-400" />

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


                    {/* ========================= */}
                    {/* SCORE */}
                    {/* ========================= */}

                    <div className="text-center">

                      <p className="text-gray-400 text-sm">

                        Score

                      </p>

                      <p className="text-3xl font-bold text-cyan-400">

                        {score}%

                      </p>

                    </div>


                    {/* ========================= */}
                    {/* ACTIONS */}
                    {/* ========================= */}

                    <div className="flex flex-wrap gap-3">

                      {/* VIEW PDF */}

                      {session.pdfPath && (

                        <button
                          onClick={() =>
                            handleViewPDF(
                              session
                            )
                          }
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-xl flex items-center gap-2 font-semibold"
                        >

                          <FaEye />

                          View PDF

                        </button>

                      )}


                      {/* OPEN SESSION */}

                      <button
                        onClick={() =>
                          navigate(
                            `/study-session/${sessionId}`
                          )
                        }
                        className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-3 rounded-xl flex items-center gap-2 font-semibold"
                      >

                        <FaBook />

                        Open

                      </button>


                      {/* DELETE */}

                      <button
                        onClick={() =>
                          handleDelete(
                            sessionId
                          )
                        }
                        disabled={
                          deletingId ===
                          sessionId
                        }
                        className="bg-slate-700 hover:bg-slate-600 disabled:opacity-50 text-white px-4 py-3 rounded-xl flex items-center gap-2 font-semibold"
                      >

                        <FaTrash />

                        {deletingId ===
                        sessionId
                          ? "Deleting..."
                          : "Delete"}

                      </button>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        )}

      </div>

    </Layout>

  );

}


export default History;

