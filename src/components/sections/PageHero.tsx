import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Photo } from "@/data/photos";
import type { Crumb } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";

type PageHeroProps = { title: string; lead: string; photo: Photo; position?: string; crumbs: Crumb[] };

/** Full-bleed photograph with the page's H1. List the route in `photoHeroPaths` when using it. */
export function PageHero({ title, lead, photo, position, crumbs }: PageHeroProps) {
  return (
    <section className="panel relative isolate mt-2 flex min-h-[78svh] items-end bg-charcoal sm:mt-3 text-cream">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(max-aspect-ratio: 3/2) 75svh, 100vw"
        style={{ objectPosition: position }}
        className="-z-20 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(25_25_25/0.6),rgb(25_25_25/0.12)_28%,rgb(25_25_25/0.5)_55%,rgb(25_25_25/0.92))]" />
      <div className="shell pt-40 pb-12 lg:pb-16">
        <Breadcrumbs crumbs={crumbs} className="mb-5" />
        <Reveal>
          <h1 className="max-w-[15ch] text-[clamp(2.6rem,6vw,5.5rem)] leading-none">{title}</h1>
          <p className="mt-5 max-w-[46ch] text-lg text-cream/90">{lead}</p>
        </Reveal>
      </div>
    </section>
  );
}
