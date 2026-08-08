function SummaryCard({
  title,
  icon,
  points = [],
}) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-lg">

      <div className="flex items-center gap-3 mb-6">

        <div className="text-cyan-400 text-2xl">
          {icon}
        </div>

        <h2 className="text-2xl font-bold text-white">
          {title}
        </h2>

      </div>

      {points.length === 0 ? (
        <p className="text-gray-400">
          No content generated.
        </p>
      ) : (
        <ul className="space-y-4">

          {points.map((point, index) => (
            <li
              key={index}
              className="bg-slate-800 hover:bg-slate-700 transition rounded-xl p-4 leading-7"
            >
              <span className="text-cyan-400 font-bold mr-2">
                {index + 1}.
              </span>

              {point}
            </li>
          ))}

        </ul>
      )}

    </div>
  );
}

export default SummaryCard;