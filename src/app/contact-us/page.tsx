import { Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/forms/BookingForm";
import { PlainHeader } from "@/components/sections/PlainHeader";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";
import { phoneUrl, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us for a Wedding Car Quote | Vintage Wedding Car",
  description:
    "Request a quote for vintage and luxury wedding cars. Share your date, city and event details, and we will reply about availability and pricing.",
  path: "/contact-us",
  og: "contact",
});

const linkClass = "inline-flex min-h-11 items-center gap-3 font-semibold underline decoration-gold decoration-1 underline-offset-8 hover:decoration-current";

export default function ContactPage() {
  const photo = photos.whiteClassicBougainvillea;
  return (
    <section className="shell grid gap-x-20 gap-y-12 pt-28 pb-24 lg:grid-cols-[1fr_1.4fr] lg:pt-36 lg:pb-32">
      <div>
        <PlainHeader
          title="Let’s Plan Your Arrival"
          lead="Tell us a little about your wedding. Exact details can come later; a date and a city are enough to begin."
          crumbs={[{ label: "Contact Us", href: "/contact-us" }]}
        >
          <ul className="mt-6 grid justify-items-start">
            {site.whatsapp && <li><WhatsAppLink label="Chat on WhatsApp" className={linkClass} /></li>}
            {phoneUrl && <li><a href={phoneUrl} className={linkClass}><Phone aria-hidden className="size-4.5" strokeWidth={1.6} />{site.phone}</a></li>}
            {site.email && <li><a href={`mailto:${site.email}`} className={linkClass}><Mail aria-hidden className="size-4.5" strokeWidth={1.6} />{site.email}</a></li>}
            {site.address && <li className="flex gap-3 py-2 text-stone"><MapPin aria-hidden className="mt-1 size-4.5 shrink-0" strokeWidth={1.6} />{site.address}</li>}
          </ul>
        </PlainHeader>
        <div className="relative mt-12 hidden aspect-[4/5] overflow-hidden rounded-card bg-beige lg:block">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 36vw, 1px" className="object-cover object-[72%_50%]" />
        </div>
      </div>
      <BookingForm />
    </section>
  );
}
