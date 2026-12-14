import type { ComponentProps } from "react";
import { LazyBookingForm } from "@/components/forms/LazyBookingForm";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  "Share your date, city and the kind of car you love.",
  "We reply about availability, options and pricing.",
  "You approve a quote. Only then is a booking confirmed, in writing.",
];

export function EnquirySection(props: ComponentProps<typeof LazyBookingForm>) {
  return (
    <section className="section-y">
      <div className="shell grid gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.5fr]">
        <div className="self-start lg:sticky lg:top-32">
          <SectionHeading title="Tell Us About Your Day" />
          <ol className="mt-9 max-w-[42ch]">
            {steps.map((step, index) => (
              <li key={step} className="flex items-center gap-4 py-2.5">
                <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-gold/25 font-display text-xl font-semibold lining-nums">{index + 1}</span>
                <span className="text-stone">{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <LazyBookingForm {...props} />
      </div>
    </section>
  );
}
