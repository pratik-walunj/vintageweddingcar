import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { visibleTestimonials } from "@/data/content";

/** Renders nothing in production until at least one genuine review exists. */
export function Testimonials() {
  if (visibleTestimonials.length === 0) return null;
  const [lead, ...others] = visibleTestimonials;
  return (
    <section className="panel section-y bg-beige/55">
      <div className="shell">
        <SectionHeading title="Kind Words" />
        <div className="mt-12 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Reveal><Review item={lead} large /></Reveal>
          {others.length > 0 && (
            <div className="grid content-start gap-4">
              {others.map((item, index) => (
                <Reveal key={index} delay={index * 0.1}><Review item={item} /></Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Review({ item, large = false }: { item: (typeof visibleTestimonials)[number]; large?: boolean }) {
  return (
    <figure className="card h-full p-7 sm:p-10">
      <blockquote className={`font-display leading-snug ${large ? "text-[clamp(1.9rem,3.4vw,3.1rem)]" : "text-2xl"}`}>“{item.quote}”</blockquote>
      <figcaption className="mt-5">
        <span className="font-semibold">{item.name}</span>
        <span className="text-stone">, {item.detail}</span>
        {item.placeholder && <span className="ml-3 rounded-full bg-charcoal px-3 py-1 text-xs text-cream">Placeholder, hidden in production</span>}
      </figcaption>
    </figure>
  );
}
