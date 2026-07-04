import { howItWorks } from "../../constants/howItWorks";
import StepCard from "./StepCard";

function HowItWorks() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-white">
          How <span className="text-cyan-400">CramAI</span> Works
        </h2>

        <p className="text-center text-gray-400 mt-4 max-w-2xl mx-auto">
          Prepare for your exams in four simple steps.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
          {howItWorks.map((item, index) => (
            <StepCard
              key={item.title}
              step={index + 1}
              {...item}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;