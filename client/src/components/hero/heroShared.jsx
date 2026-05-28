import { motion } from "framer-motion";

export function LetterReveal({ text }) {
  const letters = text.split("");
  return (
    <span className="hero-letter-reveal">
      {letters.map((char, i) => (
        <motion.span
          key={`${text}-${i}`}
          initial={{ opacity: 0, y: 36, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.55, delay: i * 0.028, ease: "easeOut" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export function SlideBackground({ slide, slideKey }) {
  return (
    <motion.div
      key={slideKey}
      className="hero-slide-bg"
      initial={{ opacity: 0, scale: 1.12 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      style={{ backgroundImage: `url(${slide.image})` }}
    />
  );
}

export function SlideDots({ count, current, onSelect }) {
  return (
    <div className="hero-dots" role="tablist" aria-label="Hero slides">
      {Array.from({ length: count }).map((_, i) => (
        <button
          key={i}
          type="button"
          role="tab"
          aria-selected={i === current}
          aria-label={`Slide ${i + 1}`}
          className={i === current ? "hero-dots__dot is-active" : "hero-dots__dot"}
          onClick={() => onSelect(i)}
        />
      ))}
    </div>
  );
}
