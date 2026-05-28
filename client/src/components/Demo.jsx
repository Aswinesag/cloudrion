import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  ShieldCheck,
  Rocket,
  Headphones,
  Cpu,
  Zap,
} from "lucide-react";

/* ================= TEXT ANIMATION ================= */

const text = "Why Choose Cloudio";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const charVariant = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0,
    rotateX: 180,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: "backOut",
    },
  },
};

/* ================= FEATURES ================= */

const features = [
  {
    icon: <Sparkles size={28} />,
    title: "Smart Solutions",
    desc: "Innovative and practical solutions built for real-world impact.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Quality Assurance",
    desc: "Reliable, scalable systems with top-tier performance.",
  },
  {
    icon: <Cpu size={28} />,
    title: "Custom Engineering",
    desc: "Tailored digital systems designed to fit your exact needs.",
  },
  {
    icon: <Headphones size={28} />,
    title: "24/7 Support",
    desc: "Always available to assist and grow your business.",
  },
  {
    icon: <Rocket size={28} />,
    title: "Fast Delivery",
    desc: "Rapid deployment without compromising quality.",
  },
  {
    icon: <Zap size={28} />,
    title: "End-to-End Services",
    desc: "Complete digital transformation under one roof.",
  },
];

const Whyus = () => {
  return (
    <section className="relative py-[7rem] px-[1.5rem] bg-gradient-to-br from-[#f8fbff] via-[#ffffff] to-[#fff4ef] overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-[-6rem] left-[-6rem] w-[22rem] h-[22rem] bg-orange-200/40 blur-[6rem] rounded-full" />
      <div className="absolute bottom-[-6rem] right-[-6rem] w-[22rem] h-[22rem] bg-pink-200/40 blur-[6rem] rounded-full" />

      <div className="max-w-[80rem] mx-auto relative z-10">
        
        {/* ================= HEADING ================= */}
        <div className="text-center mb-[5rem]">
          
          {/* Animated Text */}
          <motion.h2
            variants={container}
            initial="hidden"
            animate="visible"
            className="text-[2.2rem] md:text-[2.8rem] font-bold text-gray-900 leading-[1.4] flex flex-wrap justify-center"
          >
            {text.split("").map((char, index) => (
              <motion.span
                key={index}
                variants={charVariant}
                className={`inline-block ${
                  char === " " ? "w-[0.5rem]" : ""
                }`}
              >
                {char}
              </motion.span>
            ))}
          </motion.h2>

          <p className="text-gray-600 mt-[1.5rem] max-w-[40rem] mx-auto text-[1.125rem]">
            We combine innovation, speed, and precision to deliver powerful
            digital experiences that elevate your business.
          </p>
        </div>

        {/* ================= CARDS ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-[2rem]">
          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="relative p-[2rem] rounded-[1.5rem] bg-white border border-gray-200 shadow-[0_0.625rem_2.5rem_rgba(0,0,0,0.08)] hover:shadow-[0_1rem_3rem_rgba(0,0,0,0.12)] transition-all duration-300 group overflow-hidden"
            >
              
              {/* Glow */}
              <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r from-orange-100/60 via-pink-100/60 to-purple-100/60 blur-[2rem]" />

              <div className="relative z-10">
                
                {/* Icon */}
                <div className="w-[3.5rem] h-[3.5rem] flex items-center justify-center rounded-[1rem] bg-gradient-to-br from-orange-500 to-pink-500 mb-[1.25rem] shadow-md group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-gray-900 text-[1.25rem] font-semibold mb-[0.5rem]">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-[0.95rem] leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 w-0 h-[0.2rem] bg-gradient-to-r from-orange-500 to-pink-500 group-hover:w-full transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Whyus;