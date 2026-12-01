"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

// Petit cercle qui suit doucement le curseur, ordinateur uniquement
// (désactivé sur écran tactile et si « réduire les animations » est activé).
export function CurseurSuiveur() {
  const reduire = useReducedMotion();
  const [surEcranLarge, setSurEcranLarge] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const xDoux = useSpring(x, { stiffness: 200, damping: 25 });
  const yDoux = useSpring(y, { stiffness: 200, damping: 25 });

  useEffect(() => {
    // Le pointeur grossier (tactile) ne déclenche jamais mousemove
    const media = window.matchMedia("(pointer: fine) and (min-width: 1024px)");
    setSurEcranLarge(media.matches);
    if (!media.matches) return;

    const suivre = (event: MouseEvent) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
    };
    window.addEventListener("mousemove", suivre);
    return () => window.removeEventListener("mousemove", suivre);
  }, [x, y]);

  if (reduire || !surEcranLarge) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[70] h-6 w-6 rounded-full border-2 border-accent-theme"
      style={{ x: xDoux, y: yDoux }}
    />
  );
}
