"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { easeLuxe } from "./easing";

/** Settles a photograph from slightly zoomed to full frame on first view. */
export function ImageReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-card bg-beige ${className}`}>
      <m.div
        data-reveal
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.14 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px" }}
        transition={{ duration: 1.4, ease: easeLuxe }}
      >
        {children}
      </m.div>
    </div>
  );
}
