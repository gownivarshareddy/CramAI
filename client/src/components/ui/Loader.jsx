import { FaSpinner } from "react-icons/fa";

function Loader({ text = "Loading..." }) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
      <FaSpinner className="text-cyan-400 text-5xl animate-spin" />

      <p className="mt-6 text-lg text-gray-300">
        {text}
      </p>
    </div>
  );
}

export default Loader;