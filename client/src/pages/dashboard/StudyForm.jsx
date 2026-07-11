import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudy } from "../../context/StudyContext";
import { generateSummary } from "../../services/studyService";
import Input from "../ui/Input";
import Button from "../ui/Button";

function StudyForm() {
  const navigate = useNavigate();

  const { setStudyData, setLoading, loading } = useStudy();

  const [topic, setTopic] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!topic.trim()) {
      alert("Please enter a topic");
      return;
    }

    try {
      setLoading(true);

      const data = await generateSummary(topic);

      setStudyData({
        topic,
        difficulty: "Easy",
        questions: 10,
        summary: data.summary
          ? data.summary
              .split("\n")
              .filter((line) => line.trim() !== "")
          : [],
        keyConcepts: [],
        flashcards: [],
        quiz: [],
      });

      navigate("/study");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to generate summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-slate-900 rounded-xl p-6 space-y-5"
    >
      <Input
        label="Study Topic"
        placeholder="Example: Operating System"
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />

      <Button type="submit">
        {loading ? "Generating..." : "Generate AI Notes"}
      </Button>
    </form>
  );
}

export default StudyForm;