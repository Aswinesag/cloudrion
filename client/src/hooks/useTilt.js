import { useCallback, useRef, useState } from "react";

/**
 * Lightweight mouse-tracking 3D tilt for card surfaces.
 * @param {number} maxTilt - Max rotation in degrees (default 12)
 */
export function useTilt(maxTilt = 12) {
  const ref = useRef(null);
  const [style, setStyle] = useState({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    glowX: 50,
    glowY: 50,
    isActive: false,
  });

  const handleMouseMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -maxTilt;
      const rotateY = ((x - centerX) / centerX) * maxTilt;

      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`,
        glowX: (x / rect.width) * 100,
        glowY: (y / rect.height) * 100,
        isActive: true,
      });
    },
    [maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
      glowX: 50,
      glowY: 50,
      isActive: false,
    });
  }, []);

  return {
    ref,
    transform: style.transform,
    glowX: style.glowX,
    glowY: style.glowY,
    isActive: style.isActive,
    handleMouseMove,
    handleMouseLeave,
  };
}
