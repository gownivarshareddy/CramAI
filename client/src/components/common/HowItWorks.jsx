
import { howItWorks } from "../../constants/howItWorks";
import StepCard from "./StepCard";

function HowItWorks() {
  return (
    <section className="bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-24">

        <div className="text-center max-w-2xl mx-auto">

          <p className="text-cyan-400 font-semibold mb-3">
            SIMPLE WORKFLOW
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            How CramAI Works
          </h2>

          <p className="text-slate-400 mt-5">
            Prepare for your exams in four simple steps.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">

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

