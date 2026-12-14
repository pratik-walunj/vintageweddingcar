import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group/link inline-flex min-h-11 items-center gap-3 font-semibold ${className}`}>
      {children}
      <span aria-hidden className="grid size-9 place-items-center rounded-full bg-gold/25 transition-colors duration-500 group-hover/link:bg-gold">
        <ArrowRight className="size-4 transition-transform duration-500 ease-luxe group-hover/link:translate-x-0.5" strokeWidth={1.9} />
      </span>
    </Link>
  );
}
