"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

// Bloc qui apparaît au défilement (cartes, paragraphes…).
export function ApparitionAuDefilement({
  children,
  className,
  delai = 0,
}: {
  children: ReactNode;
  className?: string;
  delai?: number;
}) {
  const reduire = useReducedMotion();

  if (reduire) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: delai }}
    >
      {children}
    </motion.div>
  );
}
