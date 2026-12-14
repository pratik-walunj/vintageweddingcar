import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | Vintage Wedding Car",
  description: "How Vintage Wedding Car collects, uses and protects the personal details you share when you enquire about wedding cars.",
  path: "/privacy-policy",
});

const contact = site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : <Link href="/contact-us">our contact page</Link>;

const sections: LegalSection[] = [
  { heading: "What we collect", body: "When you send an enquiry we collect the details you enter: your name, mobile and WhatsApp numbers, email address, wedding date and city, pickup and destination, the cars and events you are interested in, and any notes you add. Please do not include sensitive information that we do not need." },
  { heading: "How we use it", body: "We use these details to reply to you, check availability, prepare a quote and, if you go ahead, arrange your wedding transport. We do not sell your personal information." },
  { heading: "Who may receive it", body: "Your details may be handled by service providers that help us run the website, receive enquiries and communicate with you. Enquiry forms are delivered to us by email through Web3Forms. If you proceed, relevant trip details may be shared with the drivers and vehicle partners involved. We may also disclose information where the law requires it." },
  { heading: "WhatsApp, phone and external links", body: "If you contact us through WhatsApp or follow a link to Instagram, those services process your information under their own privacy policies." },
  { heading: "Cookies and technical data", body: "This website does not set advertising or analytics cookies. Our hosting provider may keep standard technical logs, such as IP addresses, for security and reliability." },
  { heading: "How long we keep it", body: "We keep enquiry details only for as long as they are needed to respond, provide the service, resolve disputes and meet legal or accounting obligations." },
  { heading: "Your choices", body: <>You may ask to see, correct or delete the personal information we hold about you, or withdraw your consent to its use. Contact us through {contact}.</> },
  { heading: "Changes to this policy", body: "If our practices change, we will update this page and the date above." },
];

export default function PrivacyPage() {
  return <LegalPage title="Privacy Policy" updated="14 December 2026" crumb={{ label: "Privacy Policy", href: "/privacy-policy" }} sections={sections} />;
}
