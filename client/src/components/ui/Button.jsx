function Button({
  children,
  onClick,
  type = "button",
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`w-full rounded-xl px-6 py-3 font-semibold transition ${
        disabled
          ? "bg-gray-600 cursor-not-allowed"
          : "bg-cyan-500 hover:bg-cyan-600"
      }`}
    >
      {children}
    </button>
  );
}

export default Button;