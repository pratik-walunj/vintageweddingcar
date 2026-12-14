import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { PlainHeader } from "@/components/sections/PlainHeader";
import { ButtonLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { mainFaqs, moreFaqs } from "@/data/faqs";
import { faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wedding Car Rental FAQs: Booking & Décor | Vintage Wedding Car",
  description:
    "Answers about booking a vintage wedding car, pricing, decoration, guest transport, rain plans and how early to enquire for your wedding date.",
  path: "/faqs",
});

const groups = [{ heading: "Planning your wedding cars", items: mainFaqs }, ...moreFaqs];

export default function FaqsPage() {
  return (
    <div className="shell pt-28 pb-24 lg:pt-36 lg:pb-32">
      <JsonLd data={faqSchema(groups.flatMap((group) => group.items))} />
      <PlainHeader title="Frequently Asked Questions" crumbs={[{ label: "FAQs", href: "/faqs" }]} />
      {groups.map((group) => (
        <section key={group.heading} className="mt-16 grid gap-x-20 gap-y-6 lg:grid-cols-[1fr_2fr]">
          <h2 className="max-w-[14ch] text-heading">{group.heading}</h2>
          <FAQAccordion items={group.items} />
        </section>
      ))}
      <div className="mt-20 flex flex-wrap items-center justify-between gap-6 rounded-card bg-beige/60 p-8 sm:p-12">
        <p className="font-display text-3xl">Something else on your mind?</p>
        <ButtonLink href="/contact-us" variant="dark">Ask Us</ButtonLink>
      </div>
    </div>
  );
}
