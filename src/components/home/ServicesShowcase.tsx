import { Reveal } from "@/components/motion/Reveal";
import type { ServiceHighlight } from "@/data/services";
import { ServiceCard } from "./ServiceCard";

// Seven tiles fill a four-column mosaic: one large, one tall, one wide, four regular.
const spans = [
  "col-span-2 aspect-[5/4] sm:aspect-[2/1] lg:row-span-2 lg:aspect-auto",
  "",
  "lg:row-span-2",
  "",
  "",
  "lg:col-span-2",
  "",
];

export function ServicesShowcase({ services }: { services: ServiceHighlight[] }) {
  return (
    <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[19rem] lg:grid-cols-4">
      {services.map((service, index) => (
        <li key={service.title} className={`${index === 0 ? "" : "aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto"} ${spans[index] ?? ""}`}>
          <Reveal className="h-full" delay={(index % 3) * 0.08}>
            <ServiceCard service={service} featured={index === 0} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
