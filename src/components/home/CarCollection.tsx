import { CarCategoryCard } from "@/components/sections/CarCategoryCard";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { cars } from "@/data/cars";

/** Swipeable row on phones, three-column grid from tablet landscape up. */
export function CarCollection() {
  return (
    <section className="section-y">
      <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <SectionHeading title="Choose Your Perfect Wedding Ride" titleClassName="max-w-[18ch]" />
        <TextLink href="/our-vintage-cars">View the collection</TextLink>
      </div>
      <ul
        tabIndex={0}
        aria-label="Car categories"
        className="no-scrollbar relative mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pt-3 pb-12 lg:mx-auto lg:grid lg:max-w-[88rem] lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-[clamp(1.25rem,4.5vw,4.5rem)]"
      >
        {cars.map((car, index) => (
          <li key={car.slug} className="w-[80vw] max-w-sm shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Reveal delay={(index % 3) * 0.1} className="h-full">
              <CarCategoryCard car={car} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
