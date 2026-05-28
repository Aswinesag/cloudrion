import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Clock,
  ClipboardList,
  MapPin,
  PartyPopper,
  Phone,
  Star,
  Users,
  Wrench,
} from "lucide-react";
import careerImg from "../assets/career.jpg";
import { jobsData } from "../data/jobData";

const interviewSteps = [
  {
    id: 1,
    title: "APPLICATION SCREENING",
    duration: "2–3 days",
    icon: ClipboardList,
  },
  {
    id: 2,
    title: "PHONE/VIDEO INTERVIEW",
    duration: "30–45 min",
    icon: Phone,
  },
  {
    id: 3,
    title: "TECHNICAL ASSESSMENT",
    duration: "1–2 hours",
    icon: Wrench,
  },
  {
    id: 4,
    title: "FINAL INTERVIEW",
    duration: "45–60 min",
    icon: Users,
  },
  {
    id: 5,
    title: "OFFER & ONBOARDING",
    duration: "1–2 days",
    icon: PartyPopper,
  },
];

const delayClasses = [
  "delay-75",
  "delay-150",
  "delay-[225ms]",
  "delay-300",
  "delay-[375ms]",
  "delay-[450ms]",
  "delay-[525ms]",
  "delay-[600ms]",
  "delay-[675ms]",
];

function useScrollReveal() {
  const ref = useRef(null);
  const [hasIntersected, setHasIntersected] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node || hasIntersected) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasIntersected(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.14,
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasIntersected]);

  return [ref, hasIntersected];
}

export default function Careers() {
  const navigate = useNavigate();
  const [jobsRef, jobsVisible] = useScrollReveal();
  const [processRef, processVisible] = useScrollReveal();

  const stepsWithIcon = useMemo(() => interviewSteps, []);

  return (
    <main className="relative min-h-screen bg-[#FAF9F6] text-slate-900 overflow-hidden">
      {/* Soft off-white matrix grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:72px_72px]"
      />

      {/* Header Banner */}
      <section className="relative h-[450px] flex items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${careerImg})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
          <div className="flex h-full items-center justify-center text-center">
            <div className="max-w-4xl">
              <p className="mb-5 tracking-[0.25em] text-xs font-semibold text-orange-400 uppercase">
                CAREERS &amp; CULTURE
              </p>
<h1 className="font-[Times_New_Roman] text-5xl md:text-7xl lg:text-8xl font-semibold leading-[1.02] text-white">
                Join Our Global Team
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-7 text-white/85">
                Build premium products with a team that values clarity, ownership, and
                measurable impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Current Job Openings */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="mb-12 pt-8 md:pt-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-orange-400">
            Current Job Openings
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            Open roles for builders with taste.
          </h2>
        </div>

        <div ref={jobsRef} className="space-y-6">
          {jobsData.map((job, index) => (
            <article
              key={job.id}
              data-visible={jobsVisible}
              className={`group relative bg-white border border-slate-100 p-8 rounded-2xl overflow-hidden transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.02)] opacity-0 translate-y-6 data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 ${
                delayClasses[index] ?? "delay-[525ms]"
              }`}
            >
              {/* Invisible tracing line rule (reveals on hover) */}
              <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-orange-500 to-orange-400 transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider border border-slate-200 bg-slate-50 text-slate-500`}
                    >
                      {job.status}
                    </span>
                  </div>

                  {/* Title as primary anchor */}
                  <button
                    type="button"
                    onClick={() => navigate(`/career/${job.id}`)}
                    className="group relative inline-flex items-center gap-3"
                  >
                    <span
                      className="text-2xl font-semibold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-orange-500"
                    >
                      {job.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center justify-center text-orange-500 opacity-0 translate-x-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-transform duration-300"
                    >
                      <ArrowRight size={18} />
                    </span>
                  </button>

                  <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600">
                    {job.description}
                  </p>

                  {/* Skills badges */}
                  <div className="mt-7">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-slate-400">
                      Required Skills
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 pt-1">
                  <p className="text-sm font-semibold text-orange-500">
                    Salary: {job.salary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 text-sm text-slate-600 sm:grid-cols-2">
                    <div className="flex items-center gap-2">
                      <Building2 size={16} className="text-orange-500" />
                      {job.department}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} className="text-orange-500" />
                      {job.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-orange-500" />
                      {job.type}
                    </div>
                    <div className="flex items-center gap-2">
                      <Star size={16} className="text-orange-500" />
                      {job.experience}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interview Process Timeline */}
      <section className="mx-auto max-w-4xl px-6 pt-24 md:pt-32 pb-24">
        <div className="mb-12">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-orange-400">
            Our Interview Process
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            A clear process from application to onboarding.
          </h2>
        </div>

        {/* Left-aligned pipeline timeline (preserve structure) */}
        <div
          ref={processRef}
          data-visible={processVisible}
          className="relative border-l-2 border-slate-200 pl-10 space-y-12 ml-4 md:ml-8 mt-16"
        >
          {stepsWithIcon.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.id}
                data-visible={processVisible}
                className={`group relative bg-white/60 border border-slate-100 p-6 rounded-xl transition-transform duration-300 opacity-0 translate-y-6 data-[visible=true]:opacity-100 data-[visible=true]:translate-y-0 ${
                  delayClasses[index] ?? "delay-[450ms]"
                } hover:translate-x-1`}
              >
                {/* Timeline indicator ring */}
                <span
                  className="absolute -left-[9px] top-1.5 bg-white border-2 border-slate-300 rounded-full w-4 h-4 group-hover:border-orange-500 group-hover:bg-orange-500 transition-all duration-300"
                />

                <div className="flex items-start gap-4">
                  <div className="min-w-[6.5rem]">
                    <p className="font-mono tracking-wider text-xs text-slate-400 group-hover:text-orange-500 duration-300">
                      PHASE {String(step.id).padStart(2, "0")} //
                    </p>
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-lg font-semibold tracking-tight text-slate-900 group-hover:text-orange-500 transition-colors duration-300">
                        {step.title}
                      </h3>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/60">
                        <Icon size={18} className="text-orange-500" />
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      Duration: <span className="font-semibold text-slate-900">{step.duration}</span>
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

