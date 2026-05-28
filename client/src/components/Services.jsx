import { useEffect, useRef, useState } from "react";
import ServiceCard from "./ServiceCard";
import { serviceCatalog } from "./serviceData";
import servicesHeroImg from "../assets/Services.jpg";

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
        threshold: 0.14,
      }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [hasIntersected]);

  return [ref, hasIntersected];
}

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

const ServicesSection = () => {
  const [gridRef, gridVisible] = useScrollReveal();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#FAF9F6] text-slate-900">
      {/* Soft off-white matrix grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.55] [background-image:linear-gradient(to_right,rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.06)_1px,transparent_1px)] [background-size:72px_72px]"
      />

      {/* Header Banner (edge-to-edge) */}
      <section className="relative w-full h-[420px] md:h-[480px] flex items-center overflow-hidden mb-20">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center bg-no-repeat w-full h-full"
          style={{ backgroundImage: `url(${servicesHeroImg})` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-slate-950/45 backdrop-blur-[1px]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full text-center md:text-left">
          <div className="max-w-4xl">
            <p className="text-orange-400 font-mono text-xs tracking-[0.3em] font-bold mb-4 block uppercase">
              OUR SERVICES &amp; CAPABILITIES
            </p>
            <h1 className="text-white text-5xl md:text-7xl font-bold leading-tight max-w-4xl">
              Our Core Services
            </h1>
            <p className="text-white/80 max-w-2xl mt-6 text-base md:text-lg leading-relaxed">
              Executive-grade delivery for product teams: cloud systems, automation, UX engineering, and enterprise-ready implementations.
            </p>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pt-0 pb-24 sm:px-8 lg:px-12">
        <div
          ref={gridRef}
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10"
        >
          {serviceCatalog.map((service, index) => (
            <ServiceCard
              key={service.slug}
              service={service}
              visible={gridVisible}
              delayClass={delayClasses[index]}
              offsetClass={index % 3 === 1 || index % 3 === 2 ? "lg:translate-y-6" : ""}
            />
          ))}
        </div>
      </section>
    </main>
  );
};

export default ServicesSection;
