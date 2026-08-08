import { Link, useNavigate } from "react-router-dom";

import {
  FaBrain,
  FaSignOutAlt,
  FaUserCircle,
  FaUpload,
  FaHome,
  FaRobot,
  FaHistory,
  FaChartBar,
} from "react-icons/fa";

import { useAuth } from "../../context/AuthContext";

function Navbar() {

  const navigate = useNavigate();

  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (

    <nav className="bg-slate-900 border-b border-slate-800 px-8 py-4">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/dashboard"
          className="flex items-center gap-3 text-white text-2xl font-bold"
        >
          <FaBrain className="text-cyan-400" />
          CramAI
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">

          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400"
          >
            <FaHome />
            Dashboard
          </Link>

          <Link
            to="/upload"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400"
          >
            <FaUpload />
            Upload PDF
          </Link>

          <Link
            to="/history"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400"
          >
            <FaHistory />
            History
          </Link>

          <Link
            to="/analytics"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400"
          >
            <FaChartBar />
            Analytics
          </Link>

          <Link
            to="/tutor"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400"
          >
            <FaRobot />
            AI Tutor
          </Link>

          <Link
            to="/profile"
            className="flex items-center gap-2 text-gray-300 hover:text-cyan-400"
          >
            <FaUserCircle />
            Profile
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-red-400 hover:text-red-300"
          >
            <FaSignOutAlt />
            Logout
          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;