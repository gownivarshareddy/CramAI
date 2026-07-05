import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Input({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  name,
  error,
}) {
  const [show, setShow] = useState(false);

  const inputType =
    type === "password"
      ? (show ? "text" : "password")
      : type;

  return (
    <div className="flex flex-col gap-2">

      <label className="text-gray-300 font-medium">
        {label}
      </label>

      <div className="relative">

        <input
          type={inputType}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`w-full bg-slate-800 border rounded-xl px-4 py-3 pr-12 text-white outline-none transition ${
            error
              ? "border-red-500"
              : "border-slate-700 focus:border-cyan-400"
          }`}
        />

        {type === "password" && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}

      </div>

      {error && (
        <p className="text-red-400 text-sm">
          {error}
        </p>
      )}

    </div>
  );
}

export default Input;