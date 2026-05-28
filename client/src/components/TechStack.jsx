import { useState } from "react";
import { useInView } from "../hooks/useInView";

const techStack = [
  {
    name: "React.js",
    desc: "Modern frontend interfaces for fast and interactive web applications.",
    img: "https://img.icons8.com/color/96/react-native.png",
    glow: "bg-cyan-400",
  },
  {
    name: "Node.js",
    desc: "Scalable backend APIs and real-time server applications.",
    img: "https://img.icons8.com/color/96/nodejs.png",
    glow: "bg-green-500",
  },
  {
    name: "MongoDB",
    desc: "Flexible NoSQL database for dynamic and scalable products.",
    img: "https://img.icons8.com/color/96/mongodb.png",
    glow: "bg-emerald-500",
  },
  {
    name: "MySQL",
    desc: "Reliable relational database for structured business systems.",
    img: "https://img.icons8.com/color/96/mysql-logo.png",
    glow: "bg-blue-600",
  },
  {
    name: "Flutter",
    desc: "Cross-platform mobile apps for Android and iOS.",
    img: "https://img.icons8.com/color/96/flutter.png",
    glow: "bg-sky-500",
  },
  {
    name: "AWS",
    desc: "Cloud hosting, deployment, storage, and enterprise scaling.",
    img: "https://img.icons8.com/color/96/amazon-web-services.png",
    glow: "bg-orange-500",
  },
  {
    name: "Docker",
    desc: "Containerized deployment for secure and efficient delivery.",
    img: "https://img.icons8.com/color/96/docker.png",
    glow: "bg-blue-500",
  },
  {
    name: "Firebase",
    desc: "Authentication, notifications, analytics, and mobile backend.",
    img: "https://img.icons8.com/color/96/firebase.png",
    glow: "bg-amber-500",
  },
  {
    name: "Google Cloud",
    desc: "Reliable cloud infrastructure and advanced AI services.",
    img: "https://img.icons8.com/color/96/google-cloud.png",
    glow: "bg-blue-400",
  },
  {
    name: "Figma",
    desc: "Modern UI/UX design systems and interactive prototypes.",
    img: "https://img.icons8.com/color/96/figma--v1.png",
    glow: "bg-fuchsia-500",
  },
];

function TechCard({ tech, index }) {
  const [tilt, setTilt] = useState({
    transform: "rotateX(0deg) rotateY(0deg) scale(1)",
    glowX: 50,
    glowY: 50,
    isActive: false,
  });

  const { ref: inViewRef, isInView } = useInView({
    rootMargin: "-32px",
    threshold: 0.1,
    triggerOnce: true,
  });

  const staggerClass = index % 2 === 0 ? "lg:translate-y-4" : "";

  return (
    <div
      className={`[perspective:1000px] ${staggerClass} ${
        isInView ? "opacity-100" : "opacity-0"
      } transition-opacity duration-700`}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <article className="group relative h-full">
        <div
          ref={inViewRef}
          onMouseMove={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const rotateX = ((y / rect.height) - 0.5) * -32;
            const rotateY = ((x / rect.width) - 0.5) * 32;

            setTilt({
              transform: `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.06)`,
              glowX: (x / rect.width) * 100,
              glowY: (y / rect.height) * 100,
              isActive: true,
            });
          }}
          onMouseLeave={() => {
            setTilt({
              transform: "rotateX(0deg) rotateY(0deg) scale(1)",
              glowX: 50,
              glowY: 50,
              isActive: false,
            });
          }}
          style={{ transform: tilt.transform, transformStyle: "preserve-3d" }}
          className="relative overflow-hidden rounded-2xl border border-orange-200/80 bg-white/80 p-6 shadow-sm backdrop-blur-md transition-transform duration-100 ease-out will-change-transform"
        >
          {/* brand ambient glow — follows cursor */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute h-28 w-28 rounded-full blur-3xl transition-opacity duration-500 ${tech.glow} ${
              tilt.isActive ? "opacity-20" : "opacity-0"
            }`}
            style={{
              left: `${tilt.glowX}%`,
              top: `${tilt.glowY}%`,
              transform: "translate(-50%, -50%)",
            }}
          />

          <div className="relative [transform-style:preserve-3d]">
            <div className="mb-5 flex justify-center [transform:translateZ(30px)]">
              <img
                src={tech.img}
                alt={tech.name}
                className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>

            <h3 className="mb-2 text-center text-base font-semibold text-gray-900 [transform:translateZ(0)]">
              {tech.name}
            </h3>

            <p className="text-center text-sm leading-relaxed text-gray-500 [transform:translateZ(0)]">
              {tech.desc}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
}

const TechStack = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fffaf6] via-white to-[#f8fafc] px-6 py-24">
      <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-orange-100 opacity-50 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-blue-100 opacity-40 blur-3xl" />
      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-100 opacity-40 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <header className="mb-16 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-orange-500">
            Technology Stack
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            Modern Tools Behind Our{" "}
            <span className="bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
              Digital Products
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-3xl text-sm text-gray-600 md:text-base">
            We use trusted technologies to build websites, mobile apps, enterprise
            systems, and cloud-ready digital solutions.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {techStack.map((tech, index) => (
            <TechCard key={tech.name} tech={tech} index={index} />
          ))}
        </div>

        <p className="mt-16 text-center text-sm text-gray-500">
          Web Development • Mobile Apps • Cloud • UI/UX • Enterprise Solutions
        </p>
      </div>
    </section>
  );
};

export default TechStack;
