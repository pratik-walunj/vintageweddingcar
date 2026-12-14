import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  gold: "bg-linear-to-b from-[#dcc08d] to-gold text-charcoal shadow-[0_14px_30px_-14px_rgb(168_138_85/0.9)] before:bg-cream",
  dark: "bg-charcoal text-cream shadow-[0_14px_30px_-14px_rgb(25_25_25/0.7)] before:bg-gold hover:text-charcoal",
  outline: "border border-charcoal/25 bg-white text-charcoal before:bg-charcoal hover:text-cream",
  light: "border border-cream/50 bg-charcoal/45 text-cream before:bg-cream hover:text-charcoal",
} as const;

const arrows = {
  gold: "bg-charcoal text-gold",
  dark: "bg-gold text-charcoal group-hover/btn:bg-charcoal group-hover/btn:text-gold",
  outline: "bg-beige text-charcoal group-hover/btn:bg-gold",
  light: "bg-cream text-charcoal group-hover/btn:bg-charcoal group-hover/btn:text-gold",
} as const;

export type ButtonVariant = keyof typeof variants;

/** Pill button: a second colour rises from the base edge on hover. */
export const buttonClass = (variant: ButtonVariant = "gold", className = "") =>
  `group/btn relative isolate inline-flex min-h-14 items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-2 text-center text-[0.95rem] font-semibold transition-[color,translate] duration-500 ease-luxe before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-luxe hover:-translate-y-0.5 hover:before:scale-y-100 active:translate-y-0 disabled:opacity-60 ${variants[variant]} ${className}`;

/** Round arrow badge that sits at the end of a button. */
export function ButtonArrow({ variant = "gold" }: { variant?: ButtonVariant }) {
  return (
    <span aria-hidden className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-500 ${arrows[variant]}`}>
      <ArrowUpRight className="size-4.5 transition-transform duration-500 ease-luxe group-hover/btn:rotate-45" strokeWidth={1.9} />
    </span>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: ButtonVariant };

export function ButtonLink({ variant = "gold", className = "", children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClass(variant, `justify-between! pr-2! ${className}`)} {...props}>
      <span>{children}</span>
      <ButtonArrow variant={variant} />
    </Link>
  );
}
