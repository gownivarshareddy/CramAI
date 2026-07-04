import { Link } from "react-router-dom";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-gray-400">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h2 className="text-2xl font-bold text-cyan-400">
              CramAI
            </h2>

            <p className="mt-4">
              AI-powered last-minute exam preparation platform
              helping students study smarter with summaries,
              flashcards, quizzes and AI assistance.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-2">
              <Link to="/" className="hover:text-cyan-400">
                Home
              </Link>

              <Link to="/login" className="hover:text-cyan-400">
                Login
              </Link>

              <Link to="/register" className="hover:text-cyan-400">
                Register
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">
              Connect
            </h3>

            <div className="flex gap-5 text-2xl">

              <a href="#">
                <FaGithub className="hover:text-cyan-400" />
              </a>

              <a href="#">
                <FaLinkedin className="hover:text-cyan-400" />
              </a>

              <a href="#">
                <FaEnvelope className="hover:text-cyan-400" />
              </a>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 text-center">

          © {new Date().getFullYear()} CramAI.
          All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}

export default Footer;