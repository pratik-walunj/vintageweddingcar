import Link from "next/link";
import { LegalPage, type LegalSection } from "@/components/sections/LegalPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Vintage Wedding Car",
  description: "Terms for using the Vintage Wedding Car website and for wedding car enquiries, quotes, confirmations, changes and cancellations.",
  path: "/terms-and-conditions",
});

const sections: LegalSection[] = [
  { heading: "Using this website", body: "By using this website you agree to these terms. The content is provided for general information, to help you explore wedding car options and send us an enquiry." },
  { heading: "Enquiries and bookings", body: "Sending an enquiry does not reserve a car or create a contract. A booking exists only when you have accepted a quote and received our written confirmation. That confirmation sets out the car, date, timings, locations, price and payment terms." },
  { heading: "Photographs and descriptions", body: "Photographs illustrate the style of each category and may not show the exact car available. Ask for current photographs of the specific car before you confirm." },
  { heading: "Prices", body: "Prices are given by quote. Your quote will state what is included and any charges that may apply for extra hours, distance, tolls, parking, permits, taxes or decoration." },
  { heading: "Changes and cancellations", body: "Changes depend on availability. The cancellation, refund and rescheduling terms that apply to you are those stated in your written booking confirmation." },
  { heading: "On the day", body: "Please share accurate timings and locations, and make sure the venue permits vehicle access. For everyone’s safety, passengers must follow the driver’s reasonable instructions and all traffic laws. Venue and procession permissions should be arranged before the event." },
  { heading: "Events outside our control", body: "Severe weather, road closures, official restrictions or mechanical failure can affect any journey. How such events are handled will be set out in your booking confirmation." },
  { heading: "Your rights", body: "Nothing in these terms limits rights you have under applicable Indian law, including consumer protection law." },
  { heading: "Questions", body: <>If anything is unclear, please <Link href="/contact-us">contact us</Link> before you book.</> },
];

export default function TermsPage() {
  return <LegalPage title="Terms & Conditions" updated="14 December 2026" crumb={{ label: "Terms & Conditions", href: "/terms-and-conditions" }} sections={sections} />;
}
