import { features } from "../../constants/features";
import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="bg-slate-950 py-20">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-white text-center">

          Everything You Need to
          <span className="text-cyan-400">
            {" "}Ace Your Exam
          </span>

        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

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