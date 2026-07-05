import { useState } from "react";
import Button from "../ui/Button";

function Flashcard({ question, answer }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="bg-slate-900 rounded-2xl p-8 shadow-lg">

      <h2 className="text-xl font-bold text-cyan-400 mb-4">
        Question
      </h2>

      <p className="text-lg">{question}</p>

      {showAnswer && (
        <>
          <hr className="my-6 border-slate-700" />

          <h2 className="text-xl font-bold text-green-400 mb-3">
            Answer
          </h2>

          <p>{answer}</p>
        </>
      )}

      <div className="mt-8">
        <Button
          type="button"
          onClick={() => setShowAnswer(!showAnswer)}
        >
          {showAnswer ? "Hide Answer" : "Show Answer"}
        </Button>
      </div>

    </div>
  );
}

export default Flashcard;