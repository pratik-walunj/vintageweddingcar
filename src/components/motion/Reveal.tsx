"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { easeLuxe } from "./easing";

type RevealProps = { children: ReactNode; className?: string; delay?: number };

/** Fades content up once as it scrolls into view. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: easeLuxe, delay }}
    >
      {children}
    </m.div>
  );
}
