import Image from "next/image";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { photos } from "@/data/photos";

export function IntroSection() {
  const { brideGroomGarlandsCarWindow: main, whiteVintageBrassHeadlamps: detail } = photos;
  return (
    <section id="introduction" className="section-y overflow-hidden">
      <div className="shell grid items-center gap-x-20 gap-y-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <SectionHeading title="Some Moments Deserve a Grand Arrival" />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-[50ch] text-lg text-stone">
              Your wedding is a celebration of timeless memories. Make every arrival special with our carefully curated
              collection of vintage and luxury wedding cars. From the bride and groom’s grand entry to comfortable guest
              transportation, we help make every journey memorable.
            </p>
            <TextLink href="/about-us" className="mt-7">About our approach</TextLink>
          </Reveal>
        </div>
        <div className="relative pb-[16%] sm:pl-[12%]">
          <ImageReveal className="aspect-[5/4]">
            <Image src={main.src} alt={main.alt} fill sizes="(min-width: 1024px) 50vw, 92vw" className="object-cover object-[70%_50%]" />
          </ImageReveal>
          <ImageReveal className="absolute! bottom-0 left-0 aspect-[4/3] w-[46%] border-8 border-ivory sm:w-[42%]">
            <Image src={detail.src} alt={detail.alt} fill sizes="(min-width: 1024px) 22vw, 42vw" className="object-cover" />
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
