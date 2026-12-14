"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useCallback, useState } from "react";
import { easeLuxe } from "@/components/motion/easing";
import type { GalleryItem } from "@/data/gallery";
import { Lightbox } from "./Lightbox";

type GalleryGridProps = { items: GalleryItem[]; categories?: readonly string[] };

/** Masonry gallery with optional category filter and a full-screen viewer. */
export function GalleryGrid({ items, categories }: GalleryGridProps) {
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const visible = category === "All" ? items : items.filter((item) => item.category === category);

  return (
    <>
      {categories && (
        <div role="group" aria-label="Filter photos" className="mb-10 flex flex-wrap gap-2">
          {["All", ...categories].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={name === category}
              onClick={() => setCategory(name)}
              className="min-h-11 rounded-full px-5 font-medium shadow-card transition-colors duration-300 aria-[pressed=false]:bg-white aria-[pressed=false]:hover:bg-beige aria-pressed:bg-charcoal aria-pressed:text-cream"
            >
              {name}
            </button>
          ))}
        </div>
      )}

      <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, index) => (
            <m.li
              key={item.src.src}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: easeLuxe }}
              className="mb-3 break-inside-avoid sm:mb-5"
            >
              <button type="button" onClick={() => setOpen(index)} aria-label={`View photo: ${item.alt}`} className="group relative block w-full overflow-hidden rounded-[1.25rem] bg-beige sm:rounded-card">
                <Image
                  src={item.src}
                  alt={item.alt}
                  sizes="(min-width: 1024px) 30vw, 46vw"
                  className="h-auto w-full transition-transform duration-[1200ms] ease-luxe group-hover:scale-105 group-focus-visible:scale-105"
                />
                <span aria-hidden className="absolute inset-3 rounded-[0.9rem] border sm:rounded-[1.4rem] border-cream/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>

      {open !== null && <Lightbox items={visible} index={open} onChange={setOpen} onClose={close} />}
    </>
  );
}
