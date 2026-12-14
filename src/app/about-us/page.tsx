import Image from "next/image";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHero } from "@/components/sections/PageHero";
import { TextLink } from "@/components/ui/TextLink";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us: Wedding Cars With Character | Vintage Wedding Car",
  description:
    "We help couples and families in India plan beautiful wedding arrivals, with vintage and luxury cars chosen around the story of the day.",
  path: "/about-us",
  og: "about",
});

const principles = [
  { title: "Start with your story", text: "We ask about the venue, the outfits and the people before we talk about cars." },
  { title: "Say what is real", text: "Clear answers about availability and pricing, and nothing called a booking until it is confirmed in writing." },
  { title: "Think about everyone", text: "The couple’s entrance matters. So does a grandparent’s comfortable ride home." },
];

export default function AboutPage() {
  const { groomLuxuryClassicSunset: portrait, peacockGateJaipur: gate } = photos;
  return (
    <>
      <PageHero
        title="About Us"
        lead="We believe the journey to your wedding should feel like part of it."
        photo={photos.whiteVintageBrassHeadlamps}
        position="60% 50%"
        crumbs={[{ label: "About Us", href: "/about-us" }]}
      />
      <section className="section-y">
        <div className="shell grid items-center gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.1fr]">
          <ImageReveal className="aspect-[4/5] max-lg:order-2">
            <Image src={gate.src} alt={gate.alt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
          </ImageReveal>
          <Reveal>
            <h2 className="text-title">For the love of a beautiful arrival</h2>
            <div className="mt-7 grid max-w-[54ch] gap-5 text-lg text-stone">
              <p>
                Indian weddings understand arrivals. The dhol in the distance, the family gathered at the gate, the pause before
                the first garland. A remarkable car belongs in that scene.
              </p>
              <p>
                Vintage Wedding Car brings vintage and luxury wedding cars together with thoughtful planning for the couple,
                their families and their guests, so every part of the journey feels considered.
              </p>
            </div>
            <TextLink href="/our-vintage-cars" className="mt-7">Explore our cars</TextLink>
          </Reveal>
        </div>
      </section>
      <section className="panel bg-charcoal text-cream lg:grid lg:grid-cols-2">
        <div className="relative min-h-[22rem]">
          <Image src={portrait.src} alt={portrait.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-[65%_90%]" />
        </div>
        <div className="px-[clamp(1.25rem,5vw,5.5rem)] py-20 lg:py-28">
          <h2 className="text-title">How we like to work</h2>
          <ul className="mt-9">
            {principles.map((item) => (
              <li key={item.title} className="mt-3 rounded-card border border-cream/10 bg-cream/8 p-6 sm:px-8">
                <h3 className="text-heading text-gold">{item.title}</h3>
                <p className="mt-2 max-w-[46ch] text-cream/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <WhyChooseUs />
      <CtaSection />
    </>
  );
}
