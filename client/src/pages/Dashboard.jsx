import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import StudyForm from "../components/dashboard/StudyForm";
import RecentSessions from "../components/dashboard/RecentSessions";
import { useStudy } from "../context/StudyContext";

function Dashboard() {const { studyData } = useStudy();

console.log(studyData);
  return (
    <>
      <DashboardHeader />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <StatCard title="Study Sessions" value="12" />
        <StatCard title="Flashcards" value="146" />
        <StatCard title="Quiz Accuracy" value="88%" />
        <StatCard title="Current Streak" value="7 Days" />

      </div>

      <StudyForm />

      <RecentSessions />
    </>
  );
}

export default Dashboard;