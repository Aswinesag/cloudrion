import {
  Sparkles,
  ShieldCheck,
  Rocket,
  Headphones,
  Cpu,
  Zap,
} from "lucide-react";
import { useInView } from "../hooks/useInView";

const features = [
  {
    icon: Sparkles,
    title: "Smart Solutions",
    desc: "Innovative and practical solutions built for real-world impact.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Reliable, scalable systems with top-tier performance.",
  },
  {
    icon: Cpu,
    title: "Custom Engineering",
    desc: "Tailored digital systems designed to fit your exact needs.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Always available to assist and grow your business.",
  },
  {
    icon: Rocket,
    title: "Fast Delivery",
    desc: "Rapid deployment without compromising quality.",
  },
  {
    icon: Zap,
    title: "End-to-End Services",
    desc: "Complete digital transformation under one roof.",
  },
];

const leftColumn = features.filter((_, i) => i % 2 === 0);
const rightColumn = features.filter((_, i) => i % 2 === 1);

function FeatureCard({ item, index }) {
  const { ref, isInView } = useInView({
    rootMargin: "-40px 0px",
    threshold: 0.12,
    triggerOnce: true,
  });

  const Icon = item.icon;
  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${index * 90}ms` }}
      className={`group relative overflow-hidden rounded-2xl border border-slate-100/80 bg-white/40 p-6 backdrop-blur-sm transition-all duration-700 ease-out hover:-translate-y-2 hover:border-slate-200/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.03)] md:p-8 ${
        isInView ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
    >
      <div className="relative z-10">

        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-100/90 bg-white/60 text-orange-500 transition-all duration-300 group-hover:border-orange-200/60 group-hover:bg-white group-hover:shadow-[0_8px_24px_rgba(255,94,20,0.12)]">
          <Icon size={24} strokeWidth={1.75} />
        </div>

        <h3 className="mb-2 text-lg font-bold text-slate-900 md:text-xl">
          {item.title}
        </h3>

        <p className="text-sm leading-relaxed text-slate-600 md:text-[0.95rem]">
          {item.desc}
        </p>
      </div>

      <div
        className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-500 group-hover:w-full"
        aria-hidden="true"
      />
    </article>
  );
}

const Whyus = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f8fbff] via-[#ffffff] to-[#fff4ef] px-6 py-24 md:py-32">
      <div className="absolute -left-24 -top-24 h-[22rem] w-[22rem] rounded-full bg-orange-200/40 blur-[6rem]" />
      <div className="absolute -bottom-24 -right-24 h-[22rem] w-[22rem] rounded-full bg-pink-200/40 blur-[6rem]" />

      <div className="relative z-10 mx-auto max-w-[80rem]">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12">
          {/* left — corporate anchor */}
          <aside className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-500">
                Our Value Proposition
              </p>

              <h2 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-4xl lg:text-[2.85rem]">
                Why Choose Cloudio
              </h2>

              <p className="mt-6 max-w-md text-base leading-[1.8] text-slate-600 md:text-lg">
                We combine innovation, speed, and precision to deliver powerful
                digital experiences that elevate your business.
              </p>

              <div className="mt-10 hidden h-px w-24 bg-gradient-to-r from-orange-500 to-rose-500 lg:block" />
            </div>
          </aside>

          {/* right — staggered waterfall */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="flex flex-col gap-8">
                {leftColumn.map((item, i) => (
                  <FeatureCard key={item.title} item={item} index={i * 2} />
                ))}
              </div>

              <div className="flex flex-col gap-8 md:translate-y-12">
                {rightColumn.map((item, i) => (
                  <FeatureCard key={item.title} item={item} index={i * 2 + 1} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Whyus;
