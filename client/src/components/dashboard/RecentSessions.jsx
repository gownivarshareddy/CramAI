import { useEffect, useState } from "react";
import { getStudyHistory } from "../../services/studyService";

function RecentSessions() {
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const data = await getStudyHistory();
        setSessions(data.history);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return (
      <div className="bg-slate-900 rounded-2xl p-8 mt-10">
        <h2 className="text-2xl font-bold mb-6">
          Recent Study Sessions
        </h2>

        <p className="text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-2xl p-8 mt-10">
      <h2 className="text-2xl font-bold mb-6">
        Recent Study Sessions
      </h2>

      {sessions.length === 0 ? (
        <p className="text-gray-400">
          No study sessions found.
        </p>
      ) : (
        <div className="space-y-4">
          {sessions.map((session) => (
            <div
              key={session._id}
              className="bg-slate-800 rounded-xl p-4 flex justify-between items-center"
            >
              <div>
                <h3 className="font-semibold">
                  {session.topic}
                </h3>

                <p className="text-sm text-gray-400">
                  {session.difficulty}
                </p>
              </div>

              <div className="text-right">
                <p className="text-cyan-400 font-bold">
                  {session.percentage}%
                </p>

                <p className="text-sm text-gray-400">
                  {session.score}/{session.totalQuestions}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecentSessions;