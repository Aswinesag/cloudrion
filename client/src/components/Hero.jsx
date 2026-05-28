import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "../styles/hero.css";
import { heroSlides } from "./hero/heroSlides";
import { LetterReveal, SlideBackground, SlideDots } from "./hero/heroShared";

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent((c) => (c + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  const slide = heroSlides[current];
  const slideKey = String(current);
  const total = heroSlides.length;

  return (
    <section className="hero-root hero-a" aria-label="Hero">
      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-a__visual">
        <AnimatePresence mode="wait">
          <SlideBackground slide={slide} slideKey={slideKey} />
        </AnimatePresence>
      </div>

      <div className="hero-a__body">
        <SlideDots count={total} current={current} onSelect={setCurrent} />

        <AnimatePresence mode="wait">
          <motion.div key={slideKey}>
            <span className="hero-badge">{slide.badge}</span>

            <h1 className="hero-a__title">
              {slide.title.map((word) => (
                <span key={word} className="hero-a__title-line">
                  <LetterReveal text={word} />
                </span>
              ))}
            </h1>

            <p className="hero-a__sub">{slide.sub}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <aside className="hero-a__island">
        <div>
          <div className="hero-a__stat-value">{slide.stat.value}</div>
          <div className="hero-a__stat-label">{slide.stat.label}</div>
        </div>
        <div className="hero-a__actions">
          <button type="button" className="hero-btn-primary bg-orange-500 hover:bg-[#0B132B] text-white transition-colors duration-200">
            {slide.cta}
          </button>
          <button type="button" className="hero-btn-ghost border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors duration-200">
            {slide.ctaSecondary}
          </button>
        </div>
      </aside>
    </section>
  );
}
