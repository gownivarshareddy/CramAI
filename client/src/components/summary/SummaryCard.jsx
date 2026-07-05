function SummaryCard({ title, points = [] }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4">
        {title}
      </h2>

      <ul className="space-y-3">
        {points.map((point, index) => (
          <li
            key={index}
            className="bg-slate-800 rounded-lg p-3"
          >
            • {point}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SummaryCard;