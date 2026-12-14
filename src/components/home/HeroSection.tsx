"use client";

import { m } from "framer-motion";
import { getImageProps } from "next/image";
import { easeLuxe } from "@/components/motion/easing";
import { ButtonLink } from "@/components/ui/Button";
import { photos } from "@/data/photos";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 34 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: easeLuxe, delay },
});

const desktop = photos.creamVintageStoneSteps;
const mobile = photos.coupleClassicCarArchedWindows;

export function HeroSection() {
  return (
    <section className="panel relative isolate mt-2 flex min-h-[calc(100svh-1rem)] flex-col bg-charcoal sm:mt-3 sm:min-h-[calc(100svh-1.5rem)] text-cream">
      <HeroPicture />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(25_25_25/0.78),rgb(25_25_25/0.5)_42%,rgb(25_25_25/0.02)_68%,rgb(25_25_25/0.35))] max-md:bg-[linear-gradient(to_bottom,rgb(25_25_25/0.8),rgb(25_25_25/0.45)_38%,rgb(25_25_25/0.05)_48%,rgb(25_25_25/0.72)_66%,rgb(25_25_25)_85%)]" />

      <div className="shell flex flex-1 flex-col items-center pt-24 pb-22 text-center md:pt-[clamp(6.75rem,13svh,10rem)] md:pb-28">
        <h1 className="text-hero">
          <m.span data-reveal className="block" {...rise(0.1)}>Make Your Wedding</m.span>
          <m.span data-reveal className="block" {...rise(0.22)}>
            Arrival <em className="text-gold">Unforgettable</em>
          </m.span>
        </h1>
        <m.p data-reveal className="mt-auto max-w-[52ch] text-[1.05rem] text-cream md:mt-6 md:max-w-[70ch] md:text-lg" {...rise(0.4)}>
          Arrive in timeless elegance. Discover our exclusive collection of vintage and luxury wedding cars for your most
          memorable celebration.
        </m.p>
        <m.div data-reveal className="mt-6 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row md:mt-7 md:gap-4" {...rise(0.54)}>
          <ButtonLink href="/contact-us">Book Your Wedding Car</ButtonLink>
          <ButtonLink href="/our-vintage-cars" variant="light">Explore Our Cars</ButtonLink>
        </m.div>
      </div>

      <a href="#introduction" aria-label="Scroll to introduction" className="absolute bottom-0 left-1/2 hidden h-20 w-11 -translate-x-1/2 justify-center md:flex">
        <span aria-hidden className="h-full w-px animate-[scroll-cue_2.6s_ease-in-out_infinite] bg-cream" />
      </a>
    </section>
  );
}

/** One <picture>, so the browser fetches only the crop it needs and finds it in the HTML. */
function HeroPicture() {
  const common = { sizes: "100vw", fill: true, quality: 75, loading: "eager", fetchPriority: "high" } as const;
  const { props: wide } = getImageProps({ ...common, src: desktop.src, alt: "" });
  const { props: tall } = getImageProps({ ...common, src: mobile.src, alt: "Classic wedding car waiting outside an elegant venue" });
  return (
    <picture>
      <source media="(min-width: 48rem)" srcSet={wide.srcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- art direction via getImageProps */}
      <img {...tall} className="-z-20 object-cover max-md:h-[85%]! object-[42%_100%] md:origin-[45%_100%] md:scale-104 md:object-[20%_100%]" />
    </picture>
  );
}
