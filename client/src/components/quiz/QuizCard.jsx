function QuizCard({
  question,
  options,
  selectedAnswer,
  onSelect,
}) {
  return (
    <div className="bg-slate-900 rounded-2xl p-8 shadow-lg">

      <h2 className="text-2xl font-bold mb-6">
        {question}
      </h2>

      <div className="space-y-4">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelect(index)}
            className={`w-full text-left p-4 rounded-xl border transition ${
              selectedAnswer === index
                ? "bg-cyan-500 border-cyan-500"
                : "bg-slate-800 border-slate-700 hover:bg-slate-700"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

    </div>
  );
}

export default QuizCard;