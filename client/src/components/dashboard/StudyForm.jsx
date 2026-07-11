import Input from "../ui/Input";
import Button from "../ui/Button";
import { useStudy } from "../../context/StudyContext";
import { useNavigate } from "react-router-dom";
import { generateSummary } from "../../services/studyService";

function StudyForm() {
  const {
    studyData,
    setStudyData,
    loading,
    setLoading,
  } = useStudy();

  const navigate = useNavigate();

  const {
    topic,
    difficulty,
    questions,
  } = studyData;

  const handleGenerate = async () => {
    if (!topic.trim()) {
      alert("Please enter a topic.");
      return;
    }

    try {
      setLoading(true);

      const result = await generateSummary(topic);

      setStudyData({
        ...studyData,
        summary: result.summary
          ? result.summary
              .split("\n")
              .filter((line) => line.trim() !== "")
          : [],
        keyConcepts: [],
      });

      navigate("/study");

    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to generate summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-8 mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Generate Study Guide
      </h2>

      <Input
        label="Topic"
        placeholder="Enter any topic (e.g. DBMS, Java, AI, Docker...)"
        value={topic}
        onChange={(e) =>
          setStudyData({
            ...studyData,
            topic: e.target.value,
          })
        }
      />

      <div className="mt-6">
        <label className="text-gray-300">Difficulty</label>

        <select
          value={difficulty}
          onChange={(e) =>
            setStudyData({
              ...studyData,
              difficulty: e.target.value,
            })
          }
          className="w-full mt-2 bg-slate-800 rounded-xl p-3 border border-slate-700"
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </div>

      <div className="mt-6">
        <label className="text-gray-300">
          Number of Questions
        </label>

        <input
          type="number"
          value={questions}
          min="5"
          max="30"
          onChange={(e) =>
            setStudyData({
              ...studyData,
              questions: Number(e.target.value),
            })
          }
          className="w-full mt-2 bg-slate-800 rounded-xl p-3 border border-slate-700"
        />
      </div>

      <div className="mt-8">
        <Button
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate Study Guide"}
        </Button>
      </div>
    </div>
  );
}

export default StudyForm;