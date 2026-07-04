function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300 hover:-translate-y-2">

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

export default FeatureCard;