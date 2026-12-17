"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// Light parallax: the whole frame drifts up to 16px as it scrolls past, so the image
// inside is never cropped.
export function ParallaxMedia({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);
  return (
    <div ref={ref}>
      <motion.div style={{ y }} className={`overflow-hidden ${className ?? ""}`}>
        {children}
      </motion.div>
    </div>
  );
}
