import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Layout from "../components/layout/Layout";
import Loader from "../components/ui/Loader";
import { getDashboardStats } from "../services/studyService";

function Analytics() {
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalQuizzes: 0,
    averageScore: 0,
    totalQuestions: 0,
    studyDays: 0,
    scoreHistory: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getDashboardStats();

      console.log("Analytics Data:", data);

      if (data.success && data.stats) {
        setStats({
          totalSessions: data.stats.totalSessions || 0,
          totalQuizzes: data.stats.totalQuizzes || 0,
          averageScore: data.stats.averageScore || 0,
          totalQuestions: data.stats.totalQuestions || 0,
          studyDays: data.stats.studyDays || 0,
          scoreHistory: data.stats.scoreHistory || [],
        });
      }
    } catch (error) {
      console.error("Analytics Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loader text="Loading Analytics..." />;
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">
            Study Analytics
          </h1>

          <p className="text-gray-400 mt-2">
            Track your preparation and quiz performance.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-5 mb-10">

          <AnalyticsCard
            title="Sessions"
            value={stats.totalSessions}
          />

          <AnalyticsCard
            title="Average Score"
            value={`${stats.averageScore}%`}
          />

          <AnalyticsCard
            title="Quizzes"
            value={stats.totalQuizzes}
          />

          <AnalyticsCard
            title="Questions"
            value={stats.totalQuestions}
          />

          <AnalyticsCard
            title="Study Days"
            value={stats.studyDays}
          />

        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

            <h2 className="text-2xl font-bold text-white mb-6">
              Score Progress
            </h2>

            <div className="h-80">

              {stats.scoreHistory.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={stats.scoreHistory}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis
                      dataKey="topic"
                      stroke="#94a3b8"
                      tick={{ fill: "#94a3b8" }}
                    />

                    <YAxis
                      domain={[0, 100]}
                      stroke="#94a3b8"
                      tick={{ fill: "#94a3b8" }}
                    />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #334155",
                        borderRadius: "10px",
                        color: "#fff",
                      }}
                    />

                    <Line
                      type="monotone"
                      dataKey="score"
                      strokeWidth={3}
                      dot={{ r: 5 }}
                    />

                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  No quiz data available
                </div>
              )}

            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">

            <h2 className="text-2xl font-bold text-white mb-6">
              Performance
            </h2>

            <div className="h-80">

              {stats.scoreHistory.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={stats.scoreHistory}>

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#334155"
                    />

                    <XAxis
                      dataKey="topic"
                      stroke="#94a3b8"
                      tick={{ fill: "#94a3b8" }}
                    />

                    <YAxis
                      domain={[0, 100]}
                      stroke="#94a3b8"
                      tick={{ fill: "#94a3b8" }}
                    />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#0f172a",
                        border: "1px solid #334155",
                        borderRadius: "10px",
                        color: "#fff",
                      }}
                    />

                    <Bar
                      dataKey="score"
                      radius={[8, 8, 0, 0]}
                    />

                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-400">
                  No performance data available
                </div>
              )}

            </div>

          </div>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 mt-8">

          <h2 className="text-2xl font-bold text-white mb-6">
            Recent Performance
          </h2>

          {stats.scoreHistory.length === 0 ? (
            <p className="text-gray-400">
              No quiz attempts yet.
            </p>
          ) : (
            <div className="space-y-3">

              {stats.scoreHistory.map((item, index) => (

                <div
                  key={index}
                  className="bg-slate-800 rounded-xl p-5 flex justify-between items-center"
                >

                  <div>

                    <h3 className="text-white font-semibold">
                      {item.topic}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      {item.date
                        ? new Date(item.date).toLocaleDateString()
                        : "Recent"}
                    </p>

                  </div>

                  <div className="text-right">

                    <p className="text-cyan-400 text-2xl font-bold">
                      {item.score || 0}%
                    </p>

                    <p className="text-gray-400 text-sm">
                      Score
                    </p>

                  </div>

                </div>

              ))}

            </div>
          )}

        </div>

      </div>
    </Layout>
  );
}

function AnalyticsCard({ title, value }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <p className="text-gray-400 text-sm">
        {title}
      </p>

      <p className="text-3xl font-bold text-white mt-2">
        {value}
      </p>

    </div>
  );
}

export default Analytics;