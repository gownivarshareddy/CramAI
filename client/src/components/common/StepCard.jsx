function StepCard({ icon: Icon, title, description, step }) {
  return (
    <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition-all duration-300 hover:-translate-y-2">

      <div className="absolute -top-4 -left-4 bg-cyan-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
        {step}
      </div>

      <Icon className="text-4xl text-cyan-400 mb-5" />

      <h3 className="text-2xl font-semibold text-white">
        {title}
      </h3>

      <p className="text-gray-400 mt-3">
        {description}
      </p>

    </div>
  );
}

export default StepCard;