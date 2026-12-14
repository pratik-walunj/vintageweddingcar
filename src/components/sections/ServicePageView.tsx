import Image from "next/image";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { getCar } from "@/data/cars";
import { services, type ServicePage } from "@/data/services";
import { serviceSchema } from "@/lib/seo";
import { CarCategoryCard } from "./CarCategoryCard";
import { EnquirySection } from "./EnquirySection";
import { FaqSection } from "./FaqSection";
import { PageHero } from "./PageHero";

export function ServicePageView({ service }: { service: ServicePage }) {
  const path = `/${service.slug}`;
  const suggested = service.cars.map(getCar).filter((car) => car !== undefined);

  return (
    <>
      <JsonLd data={serviceSchema(service.heading, service.metaDescription, path)} />
      <PageHero
        title={service.heading}
        lead={service.lead}
        photo={service.heroPhoto}
        position={service.heroPosition}
        crumbs={[{ label: service.name, href: path }]}
      />

      <section className="section-y">
        <Reveal className="shell grid gap-x-20 gap-y-7 lg:grid-cols-2">
          <h2 className="max-w-[14ch] text-title">{service.opening.heading}</h2>
          <p className="max-w-[54ch] self-end text-xl leading-relaxed text-stone">{service.opening.text}</p>
        </Reveal>
      </section>

      <div className="shell grid gap-y-24 pb-[clamp(4.5rem,9vw,9rem)] lg:gap-y-32">
        {service.stories.map((story, index) => (
          <section key={story.heading} id={story.id} className={`grid items-center gap-x-20 gap-y-9 ${index % 2 ? "lg:grid-cols-[1fr_1.15fr]" : "lg:grid-cols-[1.25fr_1fr]"}`}>
            <ImageReveal className={index % 2 ? "aspect-[4/5] lg:order-2" : "aspect-[4/3]"}>
              <Image src={story.photo.src} alt={story.photo.alt} fill sizes="(min-width: 1024px) 52vw, 92vw" className="object-cover" />
            </ImageReveal>
            <Reveal>
              <h2 className="text-title">{story.heading}</h2>
              <p className="mt-6 max-w-[48ch] text-lg text-stone">{story.text}</p>
              {story.link && <TextLink href={story.link.href} className="mt-6">{story.link.label}</TextLink>}
            </Reveal>
          </section>
        ))}
      </div>

      <section className="panel section-y bg-charcoal text-cream">
        <div className="shell">
          <SectionHeading title={service.checklist.heading} tone="dark" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2">
            {service.checklist.items.map((item) => (
              <li key={item.title} className="rounded-card border border-cream/10 bg-cream/8 p-7 sm:p-9">
                <h3 className="text-heading text-gold">{item.title}</h3>
                <p className="mt-2 max-w-[44ch] text-cream/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-y">
        <div className="shell">
          <SectionHeading title="Cars to Consider" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suggested.map((car) => (
              <li key={car.slug}><CarCategoryCard car={car} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" /></li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection title="Good to Know" items={service.faqs} />
      <EnquirySection eventType={service.eventType} />

      <nav aria-label="Other wedding services" className="shell flex flex-wrap gap-x-10 gap-y-2 py-14">
        <span className="inline-flex min-h-11 items-center font-display text-2xl">Also explore</span>
        {services.filter((item) => item.slug !== service.slug).map((item) => (
          <TextLink key={item.slug} href={`/${item.slug}`}>{item.name}</TextLink>
        ))}
      </nav>
    </>
  );
}
