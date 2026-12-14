import Link from "next/link";

export function Logo({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center whitespace-nowrap font-display text-[1.02rem] leading-none font-semibold tracking-[0.1em] uppercase sm:text-[1.3rem] sm:tracking-[0.13em] lg:text-[1.08rem] lg:tracking-[0.08em] xl:text-[1.3rem] xl:tracking-[0.13em] ${className}`}
    >
      Vintage&nbsp;<span className="text-[var(--logo-accent,var(--color-gold))]">Wedding</span>&nbsp;Car
    </Link>
  );
}
