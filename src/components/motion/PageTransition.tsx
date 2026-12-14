"use client";

import { m } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { easeLuxe } from "./easing";

// The first page paints immediately; only later navigations fade in.
let hasNavigated = false;

export function PageTransition({ children }: { children: ReactNode }) {
  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <m.div
      initial={hasNavigated ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.55, ease: easeLuxe }}
    >
      {children}
    </m.div>
  );
}
