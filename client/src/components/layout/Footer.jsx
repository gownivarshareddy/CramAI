
import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* ================= BRAND ================= */}
          <div>
            <Link
              to="/"
              className="inline-block text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition"
            >
              CramAI
            </Link>

            <p className="mt-4 leading-7 max-w-md text-slate-400">
              AI-powered exam preparation platform helping
              students study smarter with summaries,
              flashcards, quizzes and AI assistance.
            </p>
          </div>


          {/* ================= QUICK LINKS ================= */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <Link
                to="/"
                className="text-slate-400 hover:text-cyan-400 transition cursor-pointer"
              >
                Home
              </Link>

              <Link
                to="/login"
                className="text-slate-400 hover:text-cyan-400 transition cursor-pointer"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="text-slate-400 hover:text-cyan-400 transition cursor-pointer"
              >
                Register
              </Link>

            </div>
          </div>


          {/* ================= CONNECT ================= */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Connect
            </h3>

            <p className="text-slate-400 mb-5">
              Follow CramAI and stay connected.
            </p>

            <div className="flex items-center gap-4">

              {/* GitHub */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
              >
                <FaGithub />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
              >
                <FaLinkedin />
              </a>

              {/* Email */}
              <a
                href="mailto:contact@cramai.com"
                aria-label="Email"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-slate-900 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition"
              >
                <FaEnvelope />
              </a>

            </div>
          </div>

        </div>


        {/* ================= COPYRIGHT ================= */}
        <div className="border-t border-slate-800 mt-12 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} CramAI. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;
