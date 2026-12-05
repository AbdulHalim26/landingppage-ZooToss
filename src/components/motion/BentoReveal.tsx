"use client";

import React, { ReactNode } from "react";
import { motion } from "motion/react";

interface BentoRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "scale";
  duration?: number;
}

const OFFSETS: Record<
  NonNullable<BentoRevealProps["direction"]>,
  { x?: number; y?: number; scale?: number }
> = {
  up: { y: 26, scale: 0.98 },
  left: { x: -28, scale: 0.98 },
  right: { x: 28, scale: 0.98 },
  scale: { y: 14, scale: 0.95 },
};

export default function BentoReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  duration = 0.58,
}: BentoRevealProps) {
  const from = OFFSETS[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...from }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`min-w-0 ${className}`}
    >
      {children}
    </motion.div>
  );
}
