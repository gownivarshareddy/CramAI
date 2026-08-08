import { useAuth } from "../../context/AuthContext";

function DashboardHeader() {
  const { user } = useAuth();

  return (
    <div className="mb-10">
      <h1 className="text-4xl md:text-5xl font-bold text-white">
        Welcome back, {user?.name || "Student"} 👋
      </h1>

      <p className="text-gray-400 mt-3 text-lg">
        Ready to continue your AI-powered learning journey today?
      </p>
    </div>
  );
}

export default DashboardHeader;