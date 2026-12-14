import { Suspense } from "react";
import { CarCollection } from "@/components/home/CarCollection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CtaSection } from "@/components/sections/CtaSection";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { mainFaqs } from "@/data/faqs";
import { serviceHighlights } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Vintage Wedding Cars in India | Luxury Wedding Car Rental",
  description:
    "Make a grand arrival with vintage and luxury wedding car rental in India. Cars for bride and groom entries, baraats and guests. Request a quote.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* Each boundary hydrates on its own, so the page never blocks in one long task. */}
      <Suspense><IntroSection /></Suspense>
      <Suspense><CarCollection /></Suspense>
      <Suspense>
        <section className="panel section-y bg-charcoal text-cream">
          <div className="shell">
            <SectionHeading title="For Every Journey of the Celebration" titleClassName="max-w-[18ch]" />
            <ServicesShowcase services={serviceHighlights} />
          </div>
        </section>
      </Suspense>
      <Suspense><WhyChooseUs /></Suspense>
      <Suspense><GalleryPreview /></Suspense>
      <Suspense><CtaSection /></Suspense>
      <Suspense><Testimonials /></Suspense>
      <Suspense><FaqSection title="Questions, Answered" items={mainFaqs} /></Suspense>
      <Suspense><EnquirySection /></Suspense>
    </>
  );
}
