"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

/** Drifts a background photograph slightly against the scroll. */
export function Parallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, (progress) => (reduced ? "0%" : `${(progress - 0.5) * 12}%`));

  return (
    <div ref={ref} className="absolute inset-0">
      <m.div style={{ y }} className="absolute inset-x-0 -inset-y-[8%]">
        {children}
      </m.div>
    </div>
  );
}
