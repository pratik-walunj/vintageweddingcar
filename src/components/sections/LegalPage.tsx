import type { ReactNode } from "react";
import type { Crumb } from "@/lib/seo";
import { PlainHeader } from "./PlainHeader";

export type LegalSection = { heading: string; body: ReactNode };

type LegalPageProps = { title: string; updated: string; crumb: Crumb; sections: LegalSection[] };

export function LegalPage({ title, updated, crumb, sections }: LegalPageProps) {
  return (
    <div className="shell pt-28 pb-24 lg:pt-36 lg:pb-32">
      <PlainHeader title={title} crumbs={[crumb]} />
      <p className="mt-5 text-stone">Last updated: {updated}</p>
      <div className="mt-12 grid max-w-[70ch] gap-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-heading">{section.heading}</h2>
            <p className="mt-3 text-stone [&_a]:text-charcoal [&_a]:underline [&_a]:underline-offset-4">{section.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
