import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Button from "../components/ui/Button";
import { uploadPDF } from "../services/pdfService";
import { useStudy } from "../context/StudyContext";

function UploadPDF() {
  const navigate = useNavigate();
  const { setStudyData } = useStudy();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      return;
    }

    if (
      selectedFile.type !== "application/pdf" &&
      !selectedFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setFile(null);
      setMessage("Please select a PDF file");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setFile(null);
      setMessage("PDF must be less than 10MB");
      return;
    }

    setFile(selectedFile);
    setMessage("");
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a PDF file");
      return;
    }

    try {
      setLoading(true);
      setMessage("AI is creating your notes...");

      const response = await uploadPDF(file);

      console.log("AI RESPONSE:", response);

      if (!response || !response.success) {
        setMessage(
          response?.message || "PDF processing failed"
        );
        return;
      }

      setStudyData({
        sessionId: response.sessionId,
        pdfName: response.pdfName || file.name,
        topic: response.topic || "PDF Notes",
        difficulty: "Easy",
        questions: response.quiz?.length || 10,
        flashcardsCount: response.flashcards?.length || 10,
        summary: response.summary || [],
        keyConcepts: response.keyConcepts || [],
        importantQuestions: response.importantQuestions || [],
        twoMarkQuestions: response.twoMarkQuestions || [],
        fiveMarkQuestions: response.fiveMarkQuestions || [],
        flashcards: response.flashcards || [],
        quiz: response.quiz || []
      });

      console.log("SESSION ID:", response.sessionId);

      navigate("/summary");
    } catch (error) {
      console.error("UPLOAD ERROR:", error);

      setMessage(
        error.response?.data?.message ||
        error.message ||
        "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto bg-slate-900 rounded-3xl p-10">
        <h1 className="text-3xl font-bold text-white mb-6">
          Upload Exam PDF
        </h1>

        <label className="block bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-3 rounded-xl cursor-pointer text-center font-semibold">
          Select PDF

          <input
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {file && (
          <div className="mt-5 bg-slate-800 rounded-xl p-4">
            <p className="text-gray-400">
              Selected PDF
            </p>

            <p className="text-cyan-400 mt-1 break-all">
              {file.name}
            </p>

            <p className="text-gray-500 text-sm mt-1">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        )}

        <Button
          onClick={handleUpload}
          disabled={loading || !file}
          className="mt-6 w-full"
        >
          {loading
            ? "Generating Notes..."
            : "Upload PDF"}
        </Button>

        {message && (
          <p className="text-gray-300 mt-5">
            {message}
          </p>
        )}
      </div>
    </Layout>
  );
}

export default UploadPDF;