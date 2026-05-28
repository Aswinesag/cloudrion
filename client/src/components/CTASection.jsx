import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const CTASection = () => {
  return (
    <section className="relative py-28 px-6 overflow-hidden bg-[#FAF9F6]">
      {/* Low-opacity geometric matrix canvas grid */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,90,31,0.15),transparent_40%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.05),transparent_35%)]" />
        <div className="absolute inset-0 [background-image:linear-gradient(rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.18)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-0 items-stretch bg-white border border-slate-100 shadow-sm relative overflow-hidden rounded-[2.5rem]">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-7 p-12 md:p-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 text-slate-900 border border-slate-100 text-sm font-medium mb-6">
                <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-orange-500 text-[#0B132B]">
                  <Sparkles size={14} className="text-[#0B132B]" />
                </span>
                <span>Ready to Grow?</span>
                <span className="ml-1 h-1.5 w-1.5 rounded-full bg-orange-500" />
              </div>

              <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-tight">
                Build Something <span className="text-orange-500">Extraordinary</span> With Us
              </h2>

              <p className="mt-6 text-slate-600 text-lg max-w-xl leading-relaxed">
                Turn your ideas into powerful digital products with our expert team. We craft scalable, modern and high-performing solutions tailored to your business goals.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <button className="group inline-flex items-center gap-2 bg-orange-500 hover:bg-white text-white hover:text-[#0B132B] font-bold text-xs uppercase tracking-widest px-10 py-5 rounded-xl transition-all duration-300 hover:shadow-[0_10px_30px_rgba(255,90,31,0.25)]">
                  Start Your Project
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
                </button>

                <button className="px-8 py-4.5 rounded-xl border border-slate-200 hover:bg-slate-50 hover:border-slate-200 text-slate-800 bg-transparent font-bold text-xs uppercase tracking-widest transition-all duration-300">
                  View Portfolio
                </button>
              </div>
            </motion.div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="lg:col-span-5 relative h-full min-h-[460px] bg-slate-50/80 p-12 flex items-center justify-center border-l border-slate-100">
            <div className="relative w-full max-w-md bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
              <div className="text-sm uppercase tracking-[0.25em] text-slate-400 font-semibold tracking-wider text-xs">CORPORATE DELIVERY DESK</div>
              <h3 className="mt-4 text-3xl font-bold leading-tight text-slate-900">Launch faster. Scale smarter</h3>
              <p className="mt-4 text-slate-500 font-medium leading-relaxed">
                Strategy, UI/UX, development and automation — delivered with enterprise-grade precision.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  { label: "Product Roadmaps", meta: "Quarterly" },
                  { label: "Secure Engineering", meta: "SOC-ready" },
                  { label: "Automation & AI", meta: "Always-on" },
                  { label: "Performance Optimizations", meta: "99.9%" },
                ].map((item, i) => (
                  <div
                    key={i}
                  className="group flex items-center justify-between rounded-xl bg-white border border-slate-200/80 shadow-sm px-4 py-3 hover:border-slate-700 transition-colors"
                  >
              <div className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="text-slate-800 font-semibold text-base group-hover:text-orange-500 transition-colors">{item.label}</span>
                    </div>
                    <span className="bg-slate-100 text-slate-700 font-medium text-xs px-3 py-1.5 rounded-full">
                      {item.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;