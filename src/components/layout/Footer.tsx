import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { InstagramIcon } from "@/components/ui/icons";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { phoneUrl, site } from "@/lib/site";
import { Logo } from "./Logo";

const quickLinks = [
  { label: "Our Cars", href: "/our-vintage-cars" },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about-us" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact-us" },
];

const contactClass = "inline-flex min-h-11 items-center gap-3 break-words transition-colors hover:text-gold";

export function Footer() {
  return (
    <footer className="mt-3 rounded-t-[clamp(1.75rem,3.2vw,3rem)] bg-charcoal sm:mt-5 text-cream/80">
      <div className="shell grid gap-x-10 gap-y-12 pt-20 pb-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.35fr_1.2fr]">
        <div>
          <Logo className="text-cream" />
          <p className="mt-4 max-w-[36ch]">
            Vintage and luxury cars for Indian weddings, from the bride and groom’s entry to the last guest’s journey home.
          </p>
        </div>

        <FooterLinks title="Explore" links={quickLinks} />
        <FooterLinks title="Wedding services" links={services.map((service) => ({ label: service.name, href: `/${service.slug}` }))} />

        <div>
          <h2 className="text-xl text-cream">Get in touch</h2>
          <ul className="mt-3">
            <li>
              <WhatsAppLink label="WhatsApp enquiry" className={contactClass} />
            </li>
            {phoneUrl && (
              <li>
                <a href={phoneUrl} className={contactClass}>
                  <Phone aria-hidden className="size-4.5 shrink-0" strokeWidth={1.5} /> {site.phone}
                </a>
              </li>
            )}
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className={contactClass}>
                  <Mail aria-hidden className="size-4.5 shrink-0" strokeWidth={1.5} /> {site.email}
                </a>
              </li>
            )}
            {site.instagram && (
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={contactClass}>
                  <InstagramIcon className="size-4.5 shrink-0" /> Instagram
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            )}
            {site.address && (
              <li className="flex gap-3 py-2.5">
                <MapPin aria-hidden className="mt-1 size-4.5 shrink-0" strokeWidth={1.5} /> {site.address}
              </li>
            )}
          </ul>
        </div>

        {locations.length > 0 && (
          <FooterLinks title="Where we serve" links={locations.map(({ city, slug }) => ({ label: city, href: `/locations/${slug}` }))} />
        )}
      </div>

      <div className="shell">
        <div className="flex flex-col gap-x-8 gap-y-2 border-t border-cream/15 py-6 pr-16 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6">
            <li><Link href="/privacy-policy" className="inline-flex min-h-11 items-center hover:text-gold">Privacy Policy</Link></li>
            <li><Link href="/terms-and-conditions" className="inline-flex min-h-11 items-center hover:text-gold">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-xl text-cream">{title}</h2>
      <ul className="mt-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-flex min-h-10 items-center transition-colors hover:text-gold">{link.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
