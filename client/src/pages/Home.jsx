import React from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Whyus from "../components/WhyUs";
import TechStack from "../components/TechStack";
import CTASection from "../components/CTASection";

import { motion } from "framer-motion";
import {
  Cloud,
  Code,
  Boxes,
  Database,
  Megaphone,
  Mail,
  Brain,
  Shield,
  LifeBuoy,
  ChevronRight,
} from "lucide-react";

/* ================= SERVICES DATA ================= */
const services = [
  {
    title: "Cloud Solutions & DevOps",
    desc: "We design and manage scalable cloud infrastructure ensuring performance, security, and reliability.",
    icon: <Cloud size={22} />,
  },
  {
    title: "Custom Software Development",
    desc: "We build tailored software solutions aligned perfectly with your business workflows and goals.",
    icon: <Code size={22} />,
  },
  {
    title: "CloudRion Product Suite",
    desc: "We develop and deploy our own platforms to streamline operations and improve productivity.",
    icon: <Boxes size={22} />,
  },
  {
    title: "CRM & ERP Solutions",
    desc: "Enterprise-grade systems implementation to enhance control, analytics, and business visibility.",
    icon: <Database size={22} />,
  },
  {
    title: "Digital Marketing Services",
    desc: "Grow your brand visibility, reach target audience, and generate high-quality leads.",
    icon: <Megaphone size={22} />,
  },
  {
    title: "Email Marketing Automation",
    desc: "Automated email systems that nurture leads and maximize conversion rates.",
    icon: <Mail size={22} />,
  },
  {
    title: "IT Consulting & Strategy",
    desc: "We guide your business with the right technology decisions and scalable digital roadmap.",
    icon: <Brain size={22} />,
  },
  {
    title: "Security & Infrastructure",
    desc: "Advanced security solutions ensuring system stability, compliance, and protection.",
    icon: <Shield size={22} />,
  },
  {
    title: "Maintenance & Support",
    desc: "Continuous monitoring, updates, and support to ensure uninterrupted performance.",
    icon: <LifeBuoy size={22} />,
  },
];

/* ================= SERVICES COMPONENT ================= */
const ServicesSection = () => {
  return (
    <div className="bg-[#FAF9F6] text-slate-900">

      {/* HERO */}
      <section className="relative py-[6rem] px-[2rem] text-center overflow-hidden">
        <div className="absolute top-[-5rem] left-[-5rem] w-[25rem] h-[25rem] bg-orange-200/30 blur-[8rem] rounded-full"></div>
        <div className="absolute bottom-[-5rem] right-[-5rem] w-[25rem] h-[25rem] bg-purple-200/30 blur-[8rem] rounded-full"></div>

        <div className="relative z-10 max-w-[60rem] mx-auto">
          <h1 className="text-[2.8rem] md:text-[3.5rem] font-bold mb-[1.5rem] text-gray-900">
            🚀 Smart Business Products Powered by{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              CloudRion
            </span>
          </h1>

          <p className="text-gray-500 text-[1.1rem] max-w-[45rem] mx-auto">
            Transform operations, automate workflows, and scale your business
            using our intelligent cloud-based software ecosystem.
          </p>
        </div>
      </section>

      {/* GRID */}
      <section className="py-[5rem] px-[2rem]">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-[2rem]">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="group relative p-[2rem] rounded-[1.5rem] bg-white/80 backdrop-blur-xl border border-gray-100 shadow-md hover:shadow-xl"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 rounded-[1.5rem]"></div>

              <div className="relative z-10">
                <div className="w-[3rem] h-[3rem] flex items-center justify-center rounded-[0.8rem] bg-gradient-to-br from-orange-500 to-pink-500 text-white mb-[1.2rem]">
                  {service.icon}
                </div>

                <h3 className="text-[1.25rem] font-semibold mb-[0.6rem]">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-[0.95rem] mb-[1.5rem]">
                  {service.desc}
                </p>

                <div className="flex items-center text-orange-500 text-[0.9rem] font-medium">
                  Learn More
                  <ChevronRight size={16} className="ml-[0.3rem]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-[5rem] px-[2rem] text-center">
        <div className="max-w-[50rem] mx-auto bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-[2rem] p-[3rem] shadow-xl">
          <h2 className="text-[2rem] font-bold mb-[1rem]">
            Ready to Transform Your Business?
          </h2>

          <p className="mb-[2rem]">
            Let CloudRion power your digital journey with scalable solutions.
          </p>

          <button className="bg-white text-orange-600 px-[1.8rem] py-[0.7rem] rounded-full font-medium">
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
};

/* ================= HOME ================= */
export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Whyus />
      <TechStack />
      <CTASection />
    </>
  );
}
