function RecentSessions() {
  const sessions = [
    "Java Programming",
    "Database Management System",
    "Operating Systems",
    "React.js",
    "Data Structures & Algorithms",
  ];

  return (
    <div className="bg-slate-900 rounded-2xl p-8 mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Recent Study Sessions
      </h2>

      <div className="space-y-4">
        {sessions.map((session, index) => (
          <div
            key={index}
            className="bg-slate-800 rounded-xl p-4 flex justify-between items-center"
          >
            <span>{session}</span>

            <span className="text-cyan-400">
              Completed
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentSessions;