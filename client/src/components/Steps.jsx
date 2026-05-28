import React from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  ClipboardList,
  PenTool,
  Code2,
  CheckCircle,
  Rocket,
  Headphones,
} from "lucide-react";

const steps = [
  {
    id: 1,
    title: "Conceptualization & Research",
    description:
      "We combine innovative ideas with your concepts, analyze challenges, and redefine your business goals.",
    icon: Lightbulb,
  },
  {
    id: 2,
    title: "Planning",
    description:
      "We create an effective plan, define milestones, select the right tech stack, and allocate resources.",
    icon: ClipboardList,
  },
  {
    id: 3,
    title: "Design",
    description:
      "We design unique, intuitive solutions that engage your users and elevate their experience.",
    icon: PenTool,
  },
  {
    id: 4,
    title: "Development",
    description:
      "We bring your ideas to life with seamless functionality and backend integration.",
    icon: Code2,
  },
  {
    id: 5,
    title: "Testing & QA",
    description:
      "Our QA team ensures your solutions perform reliably, scale well, and meet quality standards.",
    icon: CheckCircle,
  },
  {
    id: 6,
    title: "Deployment & Launch",
    description:
      "We deploy your product, gather feedback, and ensure a smooth launch with agile practices.",
    icon: Rocket,
  },
  {
    id: 7,
    title: "Post-Launch Support",
    description:
      "We monitor performance, fix issues, and provide timely updates to keep you ahead.",
    icon: Headphones,
  },
];

const ProcessTimeline = () => {
  return (
    <section className="bg-white py-10 sm:py-12 md:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl sm:text-2xl md:text-3xl text-black font-bold text-center mb-3 sm:mb-4">
          How We Do It | Our Process
        </h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-10 md:mb-12 text-sm sm:text-base">
          A step-by-step roadmap to bring your ideas to life
        </p>

        {/* Desktop/Tablet View - Zigzag Timeline */}
        <div className="hidden md:block relative">
          {/* Vertical line in the center */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 bg-orange-500 h-full"></div>

          {steps.map((step, index) => {
            const isLeft = index % 2 === 0;
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className={`mb-12 flex w-full ${
                  isLeft ? "justify-start pr-8" : "justify-end pl-8"
                }`}
              >
                <div className={`relative w-1/2 ${isLeft ? 'pr-8' : 'pl-8'}`}>
                  {/* Icon bubble */}
                  <div className={`absolute top-0 -translate-y-2 ${
                    isLeft ? '-right-6' : '-left-6'
                  } flex items-center justify-center w-12 h-12 bg-orange-500 text-white rounded-full shadow-lg z-10`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Card */}
                  <div className="bg-white border border-gray-200 shadow-lg rounded-xl p-6 hover:shadow-2xl transition duration-300">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900">
                      Step {step.id}: {step.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-600 mt-2">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile View - Vertical Timeline */}
        <div className="md:hidden relative">
          {/* Vertical line on the left */}
          <div className="absolute top-0 left-6 w-0.5 bg-orange-500 h-full"></div>

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="mb-8 flex items-start"
              >
                {/* Icon bubble */}
                <div className="flex-shrink-0 w-12 h-12 bg-orange-500 text-white rounded-full shadow-lg z-10 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>

                {/* Card */}
                <div className="ml-4 bg-white border border-gray-200 shadow-md rounded-lg p-4 hover:shadow-lg transition duration-300 flex-1">
                  <h3 className="text-base font-semibold text-gray-900">
                    Step {step.id}: {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProcessTimeline;
