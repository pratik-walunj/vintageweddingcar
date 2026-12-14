import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import type { CarCategory } from "@/data/cars";

type CarCategoryCardProps = { car: CarCategory; sizes?: string };

export function CarCategoryCard({ car, sizes = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 82vw" }: CarCategoryCardProps) {
  const href = `/our-vintage-cars/${car.slug}`;
  return (
    <article className="group card flex h-full flex-col p-3 transition-[translate,box-shadow] duration-500 ease-luxe hover:-translate-y-2 hover:shadow-lift">
      <Link href={href} tabIndex={-1} aria-hidden className="relative block aspect-[1/1.08] overflow-hidden rounded-[1.4rem] bg-beige">
        <Image
          src={car.photo.src}
          alt=""
          fill
          sizes={sizes}
          style={{ objectPosition: car.heroPosition }}
          className="object-cover transition-transform duration-[1400ms] ease-luxe group-hover:scale-106"
        />
        <span className="absolute top-3 right-3 grid size-12 place-items-center rounded-full bg-cream text-charcoal transition-colors duration-500 group-hover:bg-gold">
          <ArrowUpRight className="size-5 transition-transform duration-500 ease-luxe group-hover:rotate-45" strokeWidth={1.7} />
        </span>
      </Link>
      <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
        <h3 className="text-heading">
          <Link href={href}>{car.name}</Link>
        </h3>
        <p className="mt-2 mb-6 text-stone">{car.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2 text-[0.9rem] font-semibold">
          <Link href={href} className="inline-flex min-h-11 grow items-center justify-center rounded-full bg-charcoal px-5 text-cream transition-colors duration-300 hover:bg-gold hover:text-charcoal">
            View Details<span className="sr-only">: {car.name}</span>
          </Link>
          <WhatsAppLink
            label="Enquire on WhatsApp"
            fallbackLabel="Enquire"
            fallbackHref={`/contact-us?car=${car.slug}`}
            message={`Hello, I am interested in ${car.name} for a wedding. Please share your available cars, pricing and booking details.`}
            className="inline-flex min-h-11 grow items-center justify-center gap-2 rounded-full bg-beige/70 px-4 transition-colors duration-300 hover:bg-gold"
          />
        </div>
      </div>
    </article>
  );
}
