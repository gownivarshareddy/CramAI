import { Navigate, useNavigate } from "react-router-dom";
import { useStudy } from "../context/StudyContext";
import SummaryCard from "../components/summary/SummaryCard";
import Button from "../components/ui/Button";

function Study() {
  const { studyData } = useStudy();
  const navigate = useNavigate();

  // If no topic has been generated yet, go back to dashboard
  if (!studyData.topic) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-8">
        {studyData.topic}
      </h1>

      <div className="grid gap-8">
        <SummaryCard
          title="Summary"
          points={studyData.summary}
        />

        <SummaryCard
          title="Key Concepts"
          points={studyData.keyConcepts}
        />
      </div>

      <div className="mt-10">
        <Button onClick={() => navigate("/flashcards")}>
          Go To Flashcards
        </Button>
      </div>
    </div>
  );
}

export default Study;