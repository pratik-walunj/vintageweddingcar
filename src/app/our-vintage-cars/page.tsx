import { Reveal } from "@/components/motion/Reveal";
import { CarCategoryCard } from "@/components/sections/CarCategoryCard";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHero } from "@/components/sections/PageHero";
import { cars } from "@/data/cars";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Vintage & Luxury Wedding Cars | Vintage Wedding Car",
  description:
    "Explore vintage classics, royal luxury cars, convertibles, sedans, SUVs and guest vehicles for Indian weddings. Find your style and enquire.",
  path: "/our-vintage-cars",
  og: "cars",
});

export default function CarsPage() {
  return (
    <>
      <PageHero
        title="Our Vintage Cars"
        lead="Six ways to arrive, each with a character of its own."
        photo={photos.creamClassicFloralPanorama}
        position="60% 60%"
        crumbs={[{ label: "Our Cars", href: "/our-vintage-cars" }]}
      />
      <section className="section-y">
        <div className="shell">
          <Reveal className="grid gap-x-20 gap-y-6 lg:grid-cols-2">
            <h2 className="max-w-[14ch] text-title">Begin with the feeling</h2>
            <p className="max-w-[54ch] self-end text-lg text-stone">
              Romantic or regal? A flourish of chrome or quiet, polished luxury? Choose the style that feels like you. We
              will confirm the specific cars available for your date. Photographs on this site show the style of each
              category, so please ask for pictures of the actual car before you book.
            </p>
          </Reveal>
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cars.map((car) => (
              <li key={car.slug}>
                <CarCategoryCard car={car} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
