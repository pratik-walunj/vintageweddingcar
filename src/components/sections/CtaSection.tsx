import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { photos } from "@/data/photos";
import { site } from "@/lib/site";

export function CtaSection() {
  const photo = photos.coupleBackSeatMonochrome;
  return (
    <section className="panel relative isolate my-3 flex min-h-[85svh] items-end bg-charcoal sm:my-5 text-cream">
      <div className="absolute inset-0 -z-20">
        <Parallax>
          <Image src={photo.src} alt={photo.alt} fill sizes="(max-aspect-ratio: 3/2) 100svh, 100vw" className="object-cover object-[56%_35%]" />
        </Parallax>
      </div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-charcoal/95 via-charcoal/45 to-charcoal/5" />
      <div className="shell grid items-end gap-x-16 gap-y-8 pt-80 pb-16 lg:grid-cols-[1.4fr_1fr] lg:pb-20">
        <Reveal>
          <h2 className="max-w-[13ch] text-title">Your Big Day Deserves a Grand Arrival</h2>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="max-w-[40ch] text-lg text-cream/90">
            Let’s make your wedding journey as beautiful as the celebration itself.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact-us">Plan Your Wedding Transport</ButtonLink>
            {site.whatsapp && <WhatsAppLink label="WhatsApp Us" className={buttonClass("light")} />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
