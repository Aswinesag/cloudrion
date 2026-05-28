import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Compass,
  FileText,
  Layers3,
  Quote,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const values = [
  {
    icon: SmileIcon,
    title: "Customer Delight",
    desc: "Every delivery is shaped around measurable value, clarity, and client confidence.",
    span: "md:col-span-3",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "We keep communication direct, decisions traceable, and expectations grounded.",
    span: "md:col-span-3",
  },
  {
    icon: Compass,
    title: "Process",
    desc: "Structured discovery, delivery rituals, and quality checks keep momentum visible.",
    span: "md:col-span-2",
  },
  {
    icon: Sparkles,
    title: "Authenticity",
    desc: "We design and engineer with intent, avoiding generic work where sharper thinking is needed.",
    span: "md:col-span-2",
  },
  {
    icon: FileText,
    title: "Accountability",
    desc: "Ownership stays clear from first brief through launch, handoff, and iteration.",
    span: "md:col-span-2",
  },
];

const processSteps = [
  "Share your product goals and operating constraints",
  "Map the technical path, timeline, and delivery model",
  "Shape the implementation plan with clear milestones",
  "Build, review, launch, and refine with your team",
];

const stats = [
  { value: "9+", label: "Years Experience" },
  { value: "100+", label: "Professionals" },
  { value: "800+", label: "Projects Delivered" },
  { value: "40+", label: "Products Built" },
];

const revealBase =
  "opacity-0 translate-y-8 pointer-events-none data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 data-[visible=true]:pointer-events-auto";

const valueDelayClasses = ["delay-0", "delay-100", "delay-200", "delay-300", "delay-400"];

function SmileIcon(props) {
  return <Users {...props} />;
}

function useScrollReveal() {
  const ref = useRef(null);
  const [hasIntersected, setHasIntersected] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node || hasIntersected) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasIntersected(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.18,
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasIntersected]);

  return [ref, hasIntersected];
}

import aboutHeroImg from "../assets/About.jpg";

export default function About() {
  const [introRef, introVisible] = useScrollReveal();
  const [missionRef, missionVisible] = useScrollReveal();
  const [valuesRef, valuesVisible] = useScrollReveal();
  const [consultationRef, consultationVisible] = useScrollReveal();
  const [statsRef, statsVisible] = useScrollReveal();

  return (
    <main className="relative overflow-hidden bg-[#FAF9F6] text-slate-950">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.28] [background-image:linear-gradient(to_right,rgba(15,23,42,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.08)_1px,transparent_1px)] [background-size:64px_64px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(249,115,22,0.16)_1px,transparent_0)] [background-size:26px_26px] opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-12rem] top-24 h-[34rem] w-[34rem] rounded-full bg-orange-200/40 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10rem] top-[42rem] h-[32rem] w-[32rem] rounded-full bg-rose-100/60 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 lg:px-12">
        <section className="relative h-[420px] md:h-[480px] flex items-center overflow-hidden mb-20 rounded-[2rem] mx-6 mt-6 shadow-sm">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${aboutHeroImg})` }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]" />

          <section
            ref={introRef}
            data-visible={introVisible}
            className={`${revealBase} relative z-10 max-w-5xl mx-auto px-10 md:px-16 w-full transition-all duration-700 ease-out hover:opacity-100`}
          >
            <div>
              <p className="text-orange-400 font-mono text-xs tracking-[0.3em] font-bold mb-4 block uppercase">
                About Cloudio
              </p>
              <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-4xl">
                Digital systems with corporate depth and product-grade polish.
              </h1>
              <p className="text-white/80 max-w-2xl mt-6 text-base md:text-lg leading-relaxed">
                We build modern websites, mobile apps, enterprise systems, and cloud-ready platforms for teams that need clarity, speed, and long-term reliability.
              </p>
            </div>
          </section>
        </section>


        <section
          ref={missionRef}
          className="mt-24 grid grid-cols-1 items-center gap-16 opacity-90 transition-opacity duration-700 ease-out hover:opacity-100 lg:grid-cols-12"
        >
          <div
            data-visible={missionVisible}
            className={`lg:col-span-6 ${revealBase} transition-all duration-700 ease-out`}
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-orange-500">
              Our Mission
            </p>
            <h2 className="font-serif text-6xl leading-[0.95] tracking-tight text-slate-950 md:text-8xl">
              Our Mission
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-9 text-slate-600">
              Empowering businesses with simple, innovative, and durable digital
              solutions that turn strategy into working products.
            </p>

            <div className="relative mt-10 max-w-xl rounded-3xl border border-white/80 bg-white/60 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.02)] backdrop-blur-md">
              <Quote className="mb-6 h-8 w-8 text-orange-500" strokeWidth={1.5} />
              <p className="text-xl leading-9 text-slate-700">
                Our commitment remains unwavering: to empower businesses through
                impactful technology that feels precise, modern, and useful from
                day one.
              </p>
              <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-5">
                <div>
                  <p className="font-semibold text-slate-950">Ragul A</p>
                  <p className="text-sm text-slate-500">CEO, Cloudio</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-orange-500" />
              </div>
            </div>
          </div>

          <div
            data-visible={missionVisible}
            className={`relative scale-95 lg:col-span-6 ${revealBase} transition-all delay-200 duration-1000 ease-out data-[visible=true]:scale-100`}
          >
            <div className="absolute -left-6 top-10 h-40 w-40 rounded-full bg-orange-300/30 blur-3xl" />
            <div className="absolute bottom-8 right-0 h-48 w-48 rounded-full bg-rose-200/60 blur-3xl" />
            <div className="relative ml-auto max-w-xl">
              <div className="absolute -right-4 -top-4 h-full w-full rounded-[2.25rem] border border-orange-200/80" />
              <div className="relative overflow-hidden rounded-[2.25rem] border border-white/80 bg-white/70 p-5 shadow-[0_30px_90px_rgba(15,23,42,0.08)] backdrop-blur-xl">
                <div className="rounded-[1.75rem] bg-slate-950 p-6 text-white">
                  <div className="mb-12 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.28em] text-orange-300">
                      Delivery Engine
                    </span>
                    <Layers3 className="h-5 w-5 text-orange-300" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                      <p className="text-4xl font-semibold tracking-tight">800+</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                        Projects
                      </p>
                    </div>
                    <div className="mt-10 rounded-2xl border border-orange-400/30 bg-orange-500/10 p-5">
                      <p className="text-4xl font-semibold tracking-tight">4.9</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                        Client Rating
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                      <p className="text-4xl font-semibold tracking-tight">24/7</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                        Cloud Watch
                      </p>
                    </div>
                    <div className="-mt-8 rounded-2xl border border-white/10 bg-white/[0.06] p-5">
                      <p className="text-4xl font-semibold tracking-tight">40+</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.22em] text-slate-400">
                        Products
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 h-28 overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(135deg,rgba(249,115,22,0.22),rgba(255,255,255,0.04))]">
                    <div className="h-full w-full [background-image:linear-gradient(120deg,transparent_0%,transparent_42%,rgba(255,255,255,0.18)_50%,transparent_58%,transparent_100%)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          ref={valuesRef}
          data-visible={valuesVisible}
          className="mt-28 opacity-90 transition-opacity duration-700 ease-out hover:opacity-100"
        >
          <div
            className={`mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between ${revealBase} transition-all duration-700 ease-out`}
            data-visible={valuesVisible}
          >
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-orange-500">
                Our Core Values
              </p>
              <h2 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-6xl">
                Principles that shape the work.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-slate-500">
              A focused operating culture for enterprise teams, startup founders,
              and growing businesses that expect sharp execution.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  data-visible={valuesVisible}
                  className={`${item.span} group rounded-3xl border border-slate-100 bg-white p-7 opacity-0 translate-y-4 pointer-events-none transition-all duration-500 ease-out data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 data-[visible=true]:pointer-events-auto hover:border-orange-500/30 hover:shadow-[0_30px_60px_rgba(249,115,22,0.05)] ${valueDelayClasses[index]}`}
                >
                  <div className="mb-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 text-slate-700 transition-colors duration-500 group-hover:border-orange-200 group-hover:text-orange-500">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {item.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section
          ref={consultationRef}
          className="mt-28 grid grid-cols-1 overflow-hidden rounded-[2rem] border border-white/80 bg-white/50 shadow-[0_30px_90px_rgba(15,23,42,0.06)] opacity-90 backdrop-blur-xl transition-opacity duration-700 ease-out hover:opacity-100 lg:grid-cols-2"
        >
          <div
            data-visible={consultationVisible}
            className="p-8 opacity-0 -translate-x-4 pointer-events-none transition-all duration-700 ease-out data-[visible=true]:opacity-100 data-[visible=true]:translate-x-0 data-[visible=true]:pointer-events-auto md:p-12"
          >
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-orange-500">
              Schedule a Consultation
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-950 md:text-5xl">
              Define the next digital system your business needs.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
              Submit your project details and we will return with a clear
              technical path, practical timeline, and delivery model.
            </p>

            <div className="mt-10 space-y-7">
              {processSteps.map((step, index) => (
                <div key={step} className="flex gap-5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-orange-500">
                    {String(index + 1).padStart(2, "0")} //
                  </span>
                  <p className="border-b border-slate-200 pb-5 text-sm leading-7 text-slate-600">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            data-visible={consultationVisible}
            className="relative overflow-hidden bg-[#0B132B] p-8 text-white opacity-0 translate-y-8 scale-[0.98] pointer-events-none transition-all delay-150 duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 data-[visible=true]:scale-100 data-[visible=true]:pointer-events-auto md:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-rose-500/10 blur-3xl"
            />
            <div className="relative">
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.32em] text-orange-300">
                    Start Brief
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-tight text-[#ff5e14]">
                    Let's Build Together
                  </h3>
                </div>
                <BadgeCheck className="h-8 w-8 text-orange-300" strokeWidth={1.5} />
              </div>

              <div className="space-y-8">
                <input
                  className="w-full bg-transparent border-b border-slate-700 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-orange-500"
                  placeholder="Name"
                />
                <input
                  className="w-full bg-transparent border-b border-slate-700 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-orange-500"
                  placeholder="Email"
                />
                <input
                  className="w-full bg-transparent border-b border-slate-700 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-orange-500"
                  placeholder="Phone"
                />
                <textarea
                  className="min-h-32 w-full resize-none bg-transparent border-b border-slate-700 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-orange-500"
                  placeholder="Your Project"
                />
              </div>

              <button className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-4 text-sm font-semibold text-white shadow-[0_18px_45px_rgba(249,115,22,0.25)] transition-transform duration-300 hover:-translate-y-0.5">
                Submit Project Brief
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section
          ref={statsRef}
          data-visible={statsVisible}
          className={`${revealBase} mt-24 transition-all duration-700 ease-out hover:opacity-100`}
        >
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {stats.map((item, index) => (
              <div
                key={item.label}
                className={`px-6 text-center ${
                  index !== stats.length - 1 ? "md:border-r md:border-slate-200" : ""
                }`}
              >
                <h3
                  data-visible={statsVisible}
                  className="scale-90 text-5xl font-semibold tracking-tight text-slate-950 transition-transform duration-300 ease-out data-[visible=true]:scale-100 md:text-6xl"
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  {item.value}
                </h3>
                <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
