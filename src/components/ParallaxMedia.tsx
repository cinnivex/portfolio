"use client";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

// Light parallax: the inner layer drifts up to 24px while the frame scrolls past.
export function ParallaxMedia({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div style={{ y }} className="h-[calc(100%+48px)] -mt-6">
        {children}
      </motion.div>
    </div>
  );
}
