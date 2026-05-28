import { useEffect, useRef, useState } from "react";

/**
 * Observes an element and returns whether it is in the viewport.
 *
 * @param {Object} options
 * @param {Element|null} options.root - Scroll container (default: viewport)
 * @param {string} options.rootMargin - IntersectionObserver rootMargin
 * @param {number} options.threshold - Visibility ratio to trigger (0–1)
 * @param {boolean} options.triggerOnce - Stop observing after first enter
 */
export function useInView({
  root = null,
  rootMargin = "0px",
  threshold = 0.1,
  triggerOnce = true,
} = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (triggerOnce) observer.unobserve(element);
        } else if (!triggerOnce) {
          setIsInView(false);
        }
      },
      { root, rootMargin, threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [root, rootMargin, threshold, triggerOnce]);

  return { ref, isInView };
}
