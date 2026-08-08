import { Link } from "react-router-dom";
import {
  FaBrain,
  FaBookOpen,
  FaRobot,
  FaBolt,
  FaArrowRight,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="bg-slate-950 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">

        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
            <span>🚀</span>
            AI-Powered Exam Preparation
          </div>

          {/* Heading */}
          <h1 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
            Prepare Smarter.
            <br />
            <span className="text-cyan-400">
              Study Faster.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-2xl mx-auto text-lg md:text-xl leading-8 text-slate-400">
            Upload your exam notes or enter a topic and let CramAI
            generate summaries, flashcards, important questions,
            quizzes, and personalized study material.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">

            <Link
              to="/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-7 py-3.5 rounded-xl font-bold transition"
            >
              Start Studying
              <FaArrowRight />
            </Link>

            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center border border-slate-700 hover:border-cyan-500 text-white px-7 py-3.5 rounded-xl font-semibold transition"
            >
              Explore Features
            </a>

          </div>

        </div>

        {/* Feature Highlights */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
            <FaBrain className="mx-auto text-cyan-400 text-2xl" />
            <p className="text-white font-semibold mt-3">
              AI Summary
            </p>
            <p className="text-slate-500 text-sm mt-1">
              Quick revision
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
            <FaBookOpen className="mx-auto text-cyan-400 text-2xl" />
            <p className="text-white font-semibold mt-3">
              Flashcards
            </p>
            <p className="text-slate-500 text-sm mt-1">
              Smart practice
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
            <FaRobot className="mx-auto text-cyan-400 text-2xl" />
            <p className="text-white font-semibold mt-3">
              AI Tutor
            </p>
            <p className="text-slate-500 text-sm mt-1">
              Ask questions
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center">
            <FaBolt className="mx-auto text-cyan-400 text-2xl" />
            <p className="text-white font-semibold mt-3">
              Mock Quiz
            </p>
            <p className="text-slate-500 text-sm mt-1">
              Test yourself
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;