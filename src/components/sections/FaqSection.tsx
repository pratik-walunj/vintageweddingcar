import type { ReactNode } from "react";
import type { Faq } from "@/data/faqs";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { FAQAccordion } from "./FAQAccordion";

export function FaqSection({ title, items }: { title: ReactNode; items: Faq[] }) {
  return (
    <section className="section-y">
      <div className="shell grid gap-x-20 gap-y-10 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <SectionHeading title={title} />
          <TextLink href="/faqs" className="mt-6">All questions and answers</TextLink>
        </div>
        <FAQAccordion items={items} />
      </div>
    </section>
  );
}
