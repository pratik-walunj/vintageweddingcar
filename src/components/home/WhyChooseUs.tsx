import { CalendarCheck, CarFront, Flower2, Sparkles, UserRound, UsersRound, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { features } from "@/data/content";

const icons: Record<(typeof features)[number]["icon"], LucideIcon> = {
  car: CarFront,
  chauffeur: UserRound,
  flower: Flower2,
  guests: UsersRound,
  schedule: CalendarCheck,
  personal: Sparkles,
};

export function WhyChooseUs() {
  return (
    <section className="section-y">
      <div className="shell grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_1.5fr]">
        <SectionHeading
          title="Every Detail Matters. Every Arrival Counts."
          text="The car is what your guests will see. The thought behind it is what you will feel."
          className="self-start lg:sticky lg:top-32"
        />
        <ul className="grid gap-4 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = icons[feature.icon];
            return (
              <li key={feature.title}>
                <Reveal delay={(index % 2) * 0.1} className="h-full">
                  <div className="group card h-full max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-x-5 p-5 sm:p-7 transition-[translate,box-shadow] duration-500 ease-luxe hover:-translate-y-1.5 hover:shadow-lift">
                    <span className="grid size-13 sm:size-15 place-items-center rounded-full bg-gold/20 text-gold-ink transition-colors duration-500 group-hover:bg-charcoal group-hover:text-gold">
                      <Icon aria-hidden className="size-7" strokeWidth={1.3} />
                    </span>
                    <h3 className="text-[1.5rem] sm:mt-5 sm:text-[1.7rem] leading-tight">{feature.title}</h3>
                    <p className="mt-2 max-w-[36ch] max-sm:col-start-2 text-stone">{feature.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
