import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Check, Plus } from "lucide-react";
import { serviceData, techLogos } from "./serviceData";

const accordionGroups = [
  { key: "whatWeBuild", title: "What We Build" },
  { key: "services", title: "Capabilities" },
  { key: "process", title: "Methodology" },
  { key: "projectTypes", title: "Engagement Models" },
];

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = serviceData[slug];
  const [activeGroup, setActiveGroup] = useState("whatWeBuild");

  if (!service) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#f8f9fb] px-6 text-center">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.35em] text-orange-500">
          Service Missing
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-[#0B132B]">
          Service Not Found
        </h1>
        <p className="mt-4 max-w-md text-slate-500">
          The service you are looking for does not exist in the current catalog.
        </p>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0B132B]"
        >
          <ArrowLeft size={16} />
          Back to Services
        </Link>
      </main>
    );
  }

  const renderGroupContent = (group) => {
    const data = service[group.key] ?? [];

    if (group.key === "whatWeBuild") {
      return (
        <div className="grid gap-3 sm:grid-cols-2">
          {data.map((item) => (
            <div key={item} className="flex gap-3 rounded-2xl bg-white/70 p-4">
              <Check className="mt-0.5 h-4 w-4 text-orange-500" />
              <span className="text-sm font-medium text-[#0B132B]">{item}</span>
            </div>
          ))}
        </div>
      );
    }

    if (group.key === "services") {
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {data.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-100 bg-white/70 p-5">
              <h4 className="font-semibold text-[#0B132B]">{item.title}</h4>
              <p className="mt-3 text-sm leading-7 text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      );
    }

    if (group.key === "process") {
      return (
        <div className="space-y-4">
          {data.map((item) => (
            <div key={item.step} className="grid gap-4 border-l-2 border-orange-500 pl-5 sm:grid-cols-[5rem_1fr_auto]">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-orange-500">
                {item.step} //
              </span>
              <div>
                <h4 className="font-semibold text-[#0B132B]">{item.title}</h4>
                <p className="mt-2 text-sm leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                {item.duration}
              </span>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {data.map((item) => (
          <div key={item.type} className="rounded-2xl border border-slate-100 bg-white/70 p-5">
            <h4 className="font-semibold text-[#0B132B]">{item.type}</h4>
            <p className="mt-3 text-sm leading-7 text-slate-500">
              {item.features}
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-orange-500">
              {item.timeline}
            </p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <main className="relative overflow-hidden bg-[#f8f9fb] text-[#0B132B]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.25] [background-image:linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:72px_72px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10rem] top-20 h-[34rem] w-[34rem] rounded-full bg-orange-200/40 blur-[120px]"
      />

      <section className="relative mx-auto max-w-7xl px-6 py-20 sm:px-8 lg:px-12">
        <Link
          to="/services"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-orange-500 transition-colors hover:text-[#0B132B]"
        >
          <ArrowLeft size={16} />
          Back to Services
        </Link>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-28 overflow-hidden rounded-3xl bg-[#0B132B] p-8 text-white shadow-[0_30px_80px_rgba(11,19,43,0.16)]">
              <div
                aria-hidden="true"
                className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"
              />
              <div className="relative">
                <span className="mt-5 inline-flex rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-orange-300">
                  {service.pillTag}
                </span>
                <h1 className="mt-8 text-4xl font-semibold tracking-tight text-white">
                  {service.title}
                </h1>
                <p className="mt-5 text-sm font-medium leading-7 text-white/80">
                  {service.subtitle}
                </p>

                <div className="mt-10 grid gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400">
                      Corporate Metric
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-orange-300">
                      {service.metric}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400">
                      Delivery Tracks
                    </p>
                    <p className="mt-3 text-2xl font-semibold">
                      {service.projectTypes?.length ?? 1}
                    </p>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-4 text-sm font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Start Consultation
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-[2rem] border border-white bg-white/70 shadow-[0_24px_70px_rgba(15,23,42,0.08)]">
              <img
                src={service.heroImage}
                alt={service.title}
                className="h-72 w-full object-cover"
              />
            </div>

            <div className="mt-12">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-orange-500">
                Executive Portal
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#0B132B] md:text-6xl">
                {service.subtitle}
              </h2>
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-500">
                {service.description}
              </p>
            </div>

            <div className="mt-12 divide-y divide-slate-100">
              {accordionGroups.map((group) => {
                const isOpen = activeGroup === group.key;

                return (
                  <section key={group.key} data-open={isOpen} className="group py-6">
                    <button
                      type="button"
                      onClick={() => setActiveGroup(isOpen ? "" : group.key)}
                      className="flex w-full items-center justify-between gap-6 text-left"
                    >
                      <h3 className="text-2xl font-semibold tracking-tight text-[#0B132B] transition-colors duration-300 group-data-[open=true]:text-orange-500">
                        {group.title}
                      </h3>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-orange-500">
                        <Plus
                          size={18}
                          className="transition-transform duration-300 group-data-[open=true]:rotate-45"
                        />
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-6">{renderGroupContent(group)}</div>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>

            <section className="mt-12">
              <h3 className="text-2xl font-semibold tracking-tight text-[#0B132B]">
                Technologies We Use
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {service.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-3 rounded-full border border-slate-100 bg-white px-4 py-2 text-sm font-medium text-[#0B132B]"
                  >
                    {techLogos[tech] && (
                      <img src={techLogos[tech]} alt="" className="h-5 w-5 object-contain" />
                    )}
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
    </main>
  );
}
