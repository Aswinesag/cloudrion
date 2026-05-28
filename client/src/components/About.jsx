import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useInView } from "../hooks/useInView";

const steps = [
  {
    title: "Understand Your Vision",
    desc: "We analyze your goals, audience and business model to create the right roadmap.",
  },
  {
    title: "Design Experience",
    desc: "We craft intuitive interfaces with premium user experiences that convert.",
  },
  {
    title: "Develop & Scale",
    desc: "Robust, secure and scalable development built for long-term growth.",
  },
  {
    title: "Launch & Grow",
    desc: "We deploy, optimize and continuously improve after launch.",
  },
];

const highlights = ["CRM Platform", "AI Automation", "E-Commerce System"];

const fullWidthHover =
  "sm:col-span-2 hover:-translate-y-1 hover:border-neutral-700 hover:shadow-[0_10px_30px_rgba(255,255,255,0.02)] transition-all duration-300";

const splitHover = "hover:scale-[1.02] transition-all duration-300";

function PhaseCardContent({ step, isPhaseOne }) {
  const phaseLabel = (
    <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.28em] text-gray-500 transition-all duration-300 group-hover:text-orange-400 group-hover:tracking-widest">
    </p>
  );

  if (isPhaseOne) {
    return (
      <>
        {phaseLabel}
        <div className="md:grid md:grid-cols-3 md:items-start md:gap-4">
          <h4 className="mb-2 font-['Playfair_Display',serif] text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-orange-300 md:col-span-1 md:mb-0">
            {step.title}
          </h4>
          <p className="text-sm leading-relaxed tracking-wide text-gray-400 md:col-span-2">
            {step.desc}
          </p>
        </div>
      </>
    );
  }

  return (
    <>
      {phaseLabel}
      <h4 className="mb-2 font-['Playfair_Display',serif] text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-orange-300">
        {step.title}
      </h4>
      <p className="text-sm leading-relaxed tracking-wide text-gray-400">
        {step.desc}
      </p>
    </>
  );
}

function PhaseCard({ step, index, hoverClasses }) {
  const { ref, isInView } = useInView({
    rootMargin: "-48px 0px",
    threshold: 0.15,
    triggerOnce: true,
  });

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${index * 120}ms` }}
      className={`group transform rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-700 ease-out hover:opacity-100 ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${hoverClasses}`}
    >
      <PhaseCardContent step={step} isPhaseOne={step.phase === "01"} />
    </article>
  );
}

const About = () => {
  return (
    <section className="relative overflow-hidden bg-[#121824] px-6 py-32">

      <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-[420px] w-[420px] rounded-full bg-pink-500/10 blur-3xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.04),transparent_35%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="mb-16 text-center md:mb-20 lg:mb-24">

          <span className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white">
            Our Process
          </span>

          <h2 className="text-4xl font-bold leading-tight text-white md:text-6xl">
            Our Proven{" "}
            <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
              Product Process
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
            A refined system to turn bold ideas into scalable digital products that
            drive measurable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
      <div className="relative overflow-hidden rounded-[2rem] border border-slate-800/80 bg-[#0B132B]/90 p-8 shadow-xl backdrop-blur-2xl md:p-10">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />
                <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-pink-500/20 blur-3xl" />

                <div className="relative z-10">
                  <h3 className="font-['Playfair_Display',serif] text-3xl font-semibold leading-[1.15] tracking-tight text-white md:text-[2.15rem]">
                    Building Products That{" "}
                    <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">
                      Actually Stand Out
                    </span>
                  </h3>

                  <p className="mt-5 text-[0.98rem] leading-[1.75] tracking-wide text-slate-400">
                    We don&apos;t just build apps — we create premium digital systems
                    that help businesses move faster and scale smarter.
                  </p>

                  <div className="mt-8 space-y-3">
                    {highlights.map((item) => (
                      <div
                        key={item}
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3"
                      >
                        <span className="text-gray-200">{item}</span>
                        <span className="inline-flex items-center gap-1 text-sm text-emerald-400">
                          <CheckCircle2 size={16} />
                          Live
                        </span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 py-4 font-semibold text-white transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Book a Demo
                    <ArrowRight
                      size={18}
                      className="transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {steps.map((step, i) => {
                const isFullWidth = i === 0 || i === 3;
                const hoverClasses = isFullWidth ? fullWidthHover : splitHover;

                return (
                  <PhaseCard
                    key={step.phase}
                    step={step}
                    index={i}
                    hoverClasses={hoverClasses}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
