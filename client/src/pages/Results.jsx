import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";

function Results() {
  const navigate = useNavigate();

  const result = JSON.parse(sessionStorage.getItem("quizResult"));

  if (!result) {
    navigate("/dashboard");
    return null;
  }

  const percentage = Math.round(
    (result.score / result.totalQuestions) * 100
  );

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <div className="bg-slate-900 rounded-2xl p-10 w-full max-w-xl text-center">

        <h1 className="text-4xl font-bold text-cyan-400">
          Quiz Completed 🎉
        </h1>

        <p className="text-gray-400 mt-4">
          Topic: {result.topic}
        </p>

        <div className="mt-8 space-y-3">

          <h2 className="text-3xl font-bold">
            {result.score} / {result.totalQuestions}
          </h2>

          <p className="text-xl">
            Accuracy: {percentage}%
          </p>

          <p className="text-green-400">
            Correct Answers: {result.score}
          </p>

          <p className="text-red-400">
            Incorrect Answers: {result.totalQuestions - result.score}
          </p>

        </div>

        <div className="flex gap-4 mt-10">

          <Button
            onClick={() => navigate("/dashboard")}
          >
            Dashboard
          </Button>

          <Button
            onClick={() => navigate("/study")}
          >
            Study Again
          </Button>

        </div>

      </div>
    </div>
  );
}

export default Results;