import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ServiceHighlight } from "@/data/services";

/** Photo tile with its title over the image. `featured` is the large lead tile. */
export function ServiceCard({ service, featured = false }: { service: ServiceHighlight; featured?: boolean }) {
  return (
    <Link href={service.href} className="group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-[1.4rem] bg-charcoal p-4 text-cream sm:rounded-[1.75rem] sm:p-6">
      <Image
        src={service.photo.src}
        alt=""
        fill
        sizes={featured ? "(min-width: 1024px) 46vw, 92vw" : "(min-width: 1024px) 30vw, 46vw"}
        className="-z-20 object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-106"
      />
      <span aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-charcoal/90 via-charcoal/40 via-40% to-transparent to-75%" />
      <span aria-hidden className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-cream/40 bg-charcoal/55 transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-charcoal sm:top-4 sm:right-4 sm:size-12">
        <ArrowUpRight className="size-5 transition-transform duration-500 ease-luxe group-hover:rotate-45" strokeWidth={1.6} />
      </span>
      <span className={`font-display leading-[1.08] font-medium text-balance ${featured ? "text-[2rem] lg:text-[2.9rem]" : "text-[1.35rem] sm:text-[1.7rem]"}`}>{service.title}</span>
      <span className={`mt-2 max-w-[38ch] text-cream/85 ${featured ? "" : "hidden text-[0.95rem] leading-snug sm:block"}`}>{service.text}</span>
    </Link>
  );
}
