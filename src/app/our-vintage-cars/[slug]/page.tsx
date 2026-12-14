import Image from "next/image";
import { notFound } from "next/navigation";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { CarCategoryCard } from "@/components/sections/CarCategoryCard";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { cars, getCar } from "@/data/cars";
import { pageMetadata, serviceSchema } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => cars.map(({ slug }) => ({ slug }));

type Props = PageProps<"/our-vintage-cars/[slug]">;

export async function generateMetadata({ params }: Props) {
  const car = getCar((await params).slug);
  if (!car) return {};
  return pageMetadata({ title: car.metaTitle, description: car.metaDescription, path: `/our-vintage-cars/${car.slug}`, og: car.og });
}

export default async function CarPage({ params }: Props) {
  const car = getCar((await params).slug);
  if (!car) notFound();
  const path = `/our-vintage-cars/${car.slug}`;
  const start = cars.indexOf(car);
  const others = [1, 2, 3].map((offset) => cars[(start + offset) % cars.length]);

  return (
    <>
      <JsonLd data={serviceSchema(`${car.name} for weddings`, car.metaDescription, path)} />
      <PageHero
        title={car.name}
        lead={car.summary}
        photo={car.photo}
        position={car.heroPosition}
        crumbs={[{ label: "Our Cars", href: "/our-vintage-cars" }, { label: car.name, href: path }]}
      />

      <section className="section-y">
        <div className="shell grid items-center gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="font-display text-[clamp(1.6rem,2.4vw,2.15rem)] leading-snug font-medium">{car.intro}</p>
            <h2 className="mt-10 text-heading">Lovely for</h2>
            <ul className="mt-4 flex flex-wrap gap-2.5">
              {car.idealFor.map((item) => (
                <li key={item} className="rounded-full bg-beige/70 px-5 py-2.5 font-medium">{item}</li>
              ))}
            </ul>
            <TextLink href={car.relatedService.href} className="mt-8">{car.relatedService.label}</TextLink>
          </Reveal>
          <ImageReveal className="aspect-[4/5]">
            <Image src={car.detailPhoto.src} alt={car.detailPhoto.alt} fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>

      <section className="panel section-y bg-charcoal text-cream">
        <div className="shell">
          <SectionHeading title="Before You Choose" />
          <ul className="mt-12 grid gap-4 lg:grid-cols-3">
            {car.goodToKnow.map((item) => (
              <li key={item.title} className="rounded-card border border-cream/10 bg-cream/8 p-7 sm:p-9">
                <h3 className="text-heading text-gold">{item.title}</h3>
                <p className="mt-3 max-w-[46ch] text-cream/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {car.vehicles.length > 0 && (
        <section className="section-y">
          <div className="shell">
            <SectionHeading title="In the Collection" />
            <ul className="mt-12 grid gap-x-9 gap-y-14 md:grid-cols-2">
              {car.vehicles.map((vehicle) => (
                <li key={vehicle.name}>
                  <div className="relative aspect-[3/2] overflow-hidden rounded-card bg-beige">
                    <Image src={vehicle.photo.src} alt={vehicle.photo.alt} fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover" />
                  </div>
                  <h3 className="mt-5 text-heading">{vehicle.name}</h3>
                  <p className="mt-1 text-gold-ink">{[vehicle.colour, vehicle.seats].filter(Boolean).join(", ")}</p>
                  <p className="mt-2 max-w-[54ch] text-stone">{vehicle.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <EnquirySection carCategory={car.slug} />

      <section className="section-y">
        <div className="shell">
          <SectionHeading title="More Ways to Arrive" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}><CarCategoryCard car={other} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" /></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
