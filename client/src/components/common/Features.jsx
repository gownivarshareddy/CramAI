
import { features } from "../../constants/features";
import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section
      id="features"
      className="bg-slate-900 border-b border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-cyan-400 font-semibold mb-3">
            POWERFUL FEATURES
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Everything You Need to
            <span className="text-cyan-400">
              {" "}Ace Your Exam
            </span>
          </h2>

          <p className="text-slate-400 mt-5">
            Everything you need to understand, practice,
            and track your exam preparation in one place.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;

