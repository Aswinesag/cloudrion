import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";

import anlzImg from "../assets/AIChatBot.jpg";
import Corporate from "../assets/Corporate.jpg";
import Analytics from "../assets/Analytics.jpg";

const projects = [
  {
    id: "crm",
    category: "crm",
    title: "CloudRion CRM",
    description:
      "Capture leads, streamline pipelines, automate follow-ups, and unify customer history in one executive dashboard.",
    image: anlzImg,
  },
  {
    id: "hr",
    category: "hr",
    title: "CloudRion HRMS",
    description:
      "Attendance, payroll, leave & performance—managed with precision across a centralized workforce platform.",
    image: Corporate,
  },
  {
    id: "billing",
    category: "billing",
    title: "CloudRion Billing System",
    description:
      "Fast, GST-ready invoicing with tax compliance, payment reminders, and clean financial summaries.",
    image: Analytics,
  },
  {
    id: "erp",
    category: "erp",
    title: "CloudRion ERP",
    description:
      "Integrate inventory, finance, HR, operations & sales into one unified system for maximum visibility.",
    image: Corporate,
  },
  {
    id: "automation",
    category: "automation",
    title: "Always-On Automation",
    description:
      "Automate reminders, workflows and operational handoffs—keeping execution consistent at scale.",
    image: anlzImg,
  },
  {
    id: "analytics",
    category: "analytics",
    title: "Executive Analytics Suite",
    description:
      "Turn operational data into confident decisions with dashboards, reporting and performance tracking.",
    image: Analytics,
  },
];

const ProjectsSection = ({ activeFilter: externalFilter = "all" }) => {
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    setActiveFilter(externalFilter);
  }, [externalFilter]);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);


  return (
    <section className="relative">
        <div className="rounded-[2.2rem] border border-slate-200/80 bg-white/60 backdrop-blur-xl p-6 md:p-8">
        <div className="flex items-center justify-between gap-6 mb-8">
          <div>
            <div className="text-slate-600 text-sm uppercase tracking-[0.28em]">
              Products & Projects
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-950">
              Premium delivery, engineered for growth.
            </h2>
            <p className="mt-3 text-slate-600 max-w-xl">
              Filter projects from the executive dock; cards glide in sequentially for a cinematic entrance.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2">
            <span className="w-2 h-2 rounded-full bg-orange-500" />
            <span className="text-slate-800 text-sm">
              {activeFilter === "all" ? "All Categories" : activeFilter.toUpperCase()}
            </span>
          </div>
        </div>

        <div>
          {/* Alternating spatial layout: even-indexed items offset vertically */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-6 md:gap-8">
            {filtered.map((p, idx) => {
              const offset = idx % 2 === 0 ? "translate-y-6" : "translate-y-0";

              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.8,
                    ease: [0.16, 1, 0.3, 1],
                    delay: idx * 0.075,
                  }}
                  className={offset}
                >
                  <ProjectCard
                    id={p.id}
                    title={p.title}
                    image={p.image}
                    description={p.description}
                  />
                </motion.div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="flex items-center justify-center py-14">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 text-slate-600">
                  <ArrowUpRight size={16} className="text-orange-500" />
                  No projects for this category.
                </div>
                <div className="mt-3 text-slate-400 text-sm">
                  Select “All” in the executive dock to view the full ecosystem.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

