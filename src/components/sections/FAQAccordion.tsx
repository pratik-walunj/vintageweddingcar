import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";

/** Native disclosure elements: keyboard accessible and no client JavaScript. */
export function FAQAccordion({ items }: { items: Faq[] }) {
  return (
    <div className="grid content-start gap-3">
      {items.map((item) => (
        <details key={item.question} className="group faq card">
          <summary className="flex list-none items-center justify-between gap-5 rounded-card px-6 py-4 sm:px-8 [&::-webkit-details-marker]:hidden">
            <h3 className="text-[1.45rem] leading-snug sm:text-[1.6rem]">{item.question}</h3>
            <Plus aria-hidden className="size-10 shrink-0 rounded-full bg-gold/25 p-2.5 transition-[rotate,background-color] duration-500 ease-luxe group-open:rotate-45 group-open:bg-gold" strokeWidth={1.8} />
          </summary>
          <p className="max-w-[65ch] px-6 pb-7 text-stone sm:px-8">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
