import { Link } from "react-router-dom";
import {
  FaHome,
  FaBook,
  FaLayerGroup,
  FaQuestionCircle,
  FaUser,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-900 p-6">

      <h1 className="text-3xl font-bold text-cyan-400 mb-10">
        CramAI
      </h1>

      <nav className="space-y-3">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaHome />
          Dashboard
        </Link>

        <Link
          to="/study"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaBook />
          Study Guide
        </Link>

        <Link
          to="/flashcards"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaLayerGroup />
          Flashcards
        </Link>

        <Link
          to="/quiz"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaQuestionCircle />
          Quiz
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaUser />
          Profile
        </Link>

        <Link
          to="/settings"
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800"
        >
          <FaCog />
          Settings
        </Link>

        <button
          className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-500 w-full text-left"
        >
          <FaSignOutAlt />
          Logout
        </button>

      </nav>

    </aside>
  );
}

export default Sidebar;