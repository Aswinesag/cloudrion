import React, { useMemo, useState } from "react";
import ProjectsSection from "./ProjectsSection";
import corporateImg from "../assets/Corporate.jpg";

const Products = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = useMemo(
    () => [
      { key: "all", label: "All" },
      { key: "crm", label: "CRM" },
      { key: "hr", label: "HR" },
      { key: "billing", label: "Billing" },
      { key: "erp", label: "ERP" },
      { key: "automation", label: "Automation" },
      { key: "analytics", label: "Analytics" },
    ],
    []
  );

  const selectedIndex = Math.max(
    0,
    categories.findIndex((c) => c.key === activeFilter)
  );

  return (
    <main className="relative px-6 py-16 overflow-hidden bg-[#FAF9F6]">
      {/* off-white/soft slate geometric matrix texture */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div
          className="absolute inset-0 [background-image:linear-gradient(rgba(226,232,240,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(226,232,240,0.35)_1px,transparent_1px)] [background-size:56px_56px]"
          style={{ mixBlendMode: "multiply" }}
        />
      </div>

      {/* Edge-to-edge banner */}
      <section className="relative w-full h-[420px] md:h-[480px] flex items-center overflow-hidden mb-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full"
          style={{ backgroundImage: `url(${corporateImg})` }}
        />
        <div aria-hidden="true" className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-left">
          <div className="max-w-3xl">
            <span className="text-orange-400 font-mono text-xs tracking-[0.3em] font-bold mb-4 block uppercase">
              OUR SOLUTIONS & INFRASTRUCTURE
            </span>
            <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
              Premium Delivery, Engineered for Growth
            </h1>
            <p className="text-white/80 max-w-xl mt-4 text-base">
              Filter products and projects from our executive dock—cards animate sequentially as they enter the canvas.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* LEFT SIDEBAR / CATEGORY DOCK */}
        <aside className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <div className="rounded-[2rem] border border-slate-800/80 bg-[#0B132B] p-6">
              <div className="text-slate-600 text-sm uppercase tracking-[0.28em]">
                Executive Navigation
              </div>

              <div className="mt-6 space-y-2">
                {categories.map((c) => {
                  const isActive = c.key === activeFilter;
                  return (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setActiveFilter(c.key)}
                      className="group w-full flex items-center justify-between gap-4 py-2"
                    >
                      <span
                        className={
                          "text-left text-sm font-semibold transition-colors " +
                          (isActive ? "text-orange-500" : "text-slate-600")
                        }
                      >
                        {c.label}
                      </span>

                      <span className="flex-1 h-[1px] bg-transparent relative">
                        <span
                          className={
                            "absolute left-0 top-1/2 -translate-y-1/2 h-[1px] w-0 transition-all duration-500 " +
                            (isActive
                              ? "bg-orange-500 w-full opacity-100"
                              : "bg-orange-500 opacity-0 group-hover:opacity-100 group-hover:w-full")
                          }
                        />
                      </span>

                      <span
                        aria-hidden="true"
                        className={
                          "w-2 h-2 rounded-full transition-colors " +
                          (isActive ? "bg-orange-500" : "bg-white/10")
                        }
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-slate-600 text-sm">Selected</div>
                <div className="mt-1 text-slate-900 font-bold">
                  {categories[selectedIndex]?.label ?? "All"}
                </div>
                <div className="mt-2 text-slate-600 text-xs leading-relaxed">
                  Filter projects below—cards animate sequentially as they enter the canvas.
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* RIGHT DISPLAY */}
        <main className="md:col-span-8">
          <ProjectsSection activeFilter={activeFilter} />
        </main>
      </div>
    </main>
  );
};

export default Products;

