import { useEffect, useState } from "react";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import StudyForm from "../components/dashboard/StudyForm";
import RecentSessions from "../components/dashboard/RecentSessions";
import { getDashboardStats } from "../services/studyService";

function Dashboard() {
  const [stats, setStats] = useState({
    sessions: 0,
    flashcards: 0,
    accuracy: 0,
    streak: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const data = await getDashboardStats();

        setStats({
          sessions: data.stats.totalSessions,
          flashcards: data.stats.flashcardsGenerated,
          accuracy: data.stats.averageAccuracy,
          streak: data.stats.currentStreak,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white text-2xl">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <>
      <DashboardHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatCard
          title="Study Sessions"
          value={stats.sessions}
        />

        <StatCard
          title="Flashcards"
          value={stats.flashcards}
        />

        <StatCard
          title="Quiz Accuracy"
          value={`${stats.accuracy}%`}
        />

        <StatCard
          title="Current Streak"
          value={`${stats.streak} Days`}
        />

      </div>

      <StudyForm />

      <RecentSessions />
    </>
  );
}

export default Dashboard;