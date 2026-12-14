import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Crumb } from "@/lib/seo";

/** Text-only page header for contact, FAQs and legal pages. */
export function PlainHeader({ title, lead, crumbs, children }: { title: string; lead?: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <header>
      <Breadcrumbs crumbs={crumbs} className="mb-6 text-stone" />
      <h1 className="max-w-[16ch] text-[clamp(2.6rem,5.4vw,4.8rem)] leading-none">{title}</h1>
      {lead && <p className="mt-6 max-w-[52ch] text-lg text-stone">{lead}</p>}
      {children}
    </header>
  );
}
