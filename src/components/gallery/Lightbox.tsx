"use client";

import { m } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import type { Photo } from "@/data/photos";

type LightboxProps = {
  items: Photo[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

const controlClass = "grid size-12 place-items-center text-cream/85 transition-colors hover:text-gold focus-visible:text-gold";

export function Lightbox({ items, index, onChange, onClose }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const photo = items[index];
  const step = (by: number) => onChange((index + by + items.length) % items.length);

  // Layout effect: close() must run while the dialog is still in the page to restore focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label="Photo viewer"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") step(1);
        if (event.key === "ArrowLeft") step(-1);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-charcoal text-cream"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between px-3 pt-2 sm:px-6">
          <p aria-live="polite" className="pl-2 text-sm tabular-nums">{index + 1} of {items.length}</p>
          <button type="button" onClick={onClose} aria-label="Close photo viewer" className={controlClass}>
            <X aria-hidden strokeWidth={1.4} />
          </button>
        </div>
        <div
          className="relative min-h-0 flex-1 touch-pan-y"
          onTouchStart={(event) => {
            swipeStart.current = event.touches.length === 1 ? event.touches[0].clientX : null;
          }}
          onTouchEnd={(event) => {
            if (swipeStart.current === null) return;
            const distance = event.changedTouches[0].clientX - swipeStart.current;
            swipeStart.current = null;
            if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
          }}
        >
          <m.div key={photo.src.src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="absolute inset-x-2 inset-y-1 sm:inset-x-20">
            <Image src={photo.src} alt={photo.alt} fill sizes="100vw" loading="eager" className="object-contain" />
          </m.div>
        </div>
        <div className="flex items-center justify-between gap-4 px-3 pb-4 sm:px-6">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={controlClass}>
            <ChevronLeft aria-hidden strokeWidth={1.4} className="size-7" />
          </button>
          <p className="text-center text-sm text-cream/80 sm:text-base">{photo.alt}</p>
          <button type="button" onClick={() => step(1)} aria-label="Next photo" className={controlClass}>
            <ChevronRight aria-hidden strokeWidth={1.4} className="size-7" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
