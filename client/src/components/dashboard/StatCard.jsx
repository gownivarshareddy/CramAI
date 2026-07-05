function StatCard({ title, value }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-lg hover:scale-105 transition">
      <h3 className="text-gray-400 text-sm">
        {title}
      </h3>

      <p className="text-3xl font-bold text-cyan-400 mt-3">
        {value}
      </p>
    </div>
  );
}

export default StatCard;