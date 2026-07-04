import { Link } from "react-router-dom";
import {
  FaBrain,
  FaBookOpen,
  FaRobot,
  FaBolt,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="min-h-[90vh] bg-slate-950 text-white flex items-center">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full">
            🚀 AI Powered Study Assistant
          </span>

          <h1 className="text-6xl font-extrabold mt-8 leading-tight">

            Ace Your Exams

            <br />

            <span className="text-cyan-400">
              in Half the Time
            </span>

          </h1>

          <p className="text-gray-400 text-xl mt-8 max-w-3xl mx-auto">

            Upload notes or enter a topic.

            Instantly generate AI summaries,

            flashcards,

            quizzes,

            and personalized study guides.

          </p>

          <div className="mt-10 flex justify-center gap-6">

            <Link
              to="/register"
              className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold"
            >
              Get Started
            </Link>

            <button
              className="border border-cyan-500 px-8 py-4 rounded-xl hover:bg-cyan-500"
            >
              Learn More
            </button>

          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-16">

            <div className="flex items-center gap-2 bg-slate-900 px-5 py-3 rounded-xl">
              <FaBrain className="text-cyan-400" />
              AI Summary
            </div>

            <div className="flex items-center gap-2 bg-slate-900 px-5 py-3 rounded-xl">
              <FaBookOpen className="text-cyan-400" />
              Flashcards
            </div>

            <div className="flex items-center gap-2 bg-slate-900 px-5 py-3 rounded-xl">
              <FaRobot className="text-cyan-400" />
              AI Chat
            </div>

            <div className="flex items-center gap-2 bg-slate-900 px-5 py-3 rounded-xl">
              <FaBolt className="text-cyan-400" />
              Mock Quiz
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;