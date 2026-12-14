"use client";

import { m } from "framer-motion";
import { Phone, X } from "lucide-react";
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import { easeLuxe } from "@/components/motion/easing";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import type { NavItem } from "@/data/navigation";
import { phoneUrl, site } from "@/lib/site";
import { Logo } from "./Logo";

type MobileMenuProps = { items: NavItem[]; path: string; onClose: () => void };

/** A native modal dialog, so focus trapping, Escape and inertness come from the browser. */
export function MobileMenu({ items, path, onClose }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);

  // Layout effect: close() must run while the dialog is still in the page to restore focus.
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    // Rotating a tablet into the desktop layout should not strand an open menu.
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", onClose);
    return () => {
      desktop.removeEventListener("change", onClose);
      dialog?.close();
    };
  }, [onClose]);

  const links = items.flatMap((item) => (item.children ? [] : [item]));
  const services = items.find((item) => item.children)?.children ?? [];

  return (
    <m.dialog
      ref={ref}
      aria-label="Menu"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: easeLuxe }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-charcoal text-cream"
    >
      <div className="shell flex min-h-full flex-col pb-10">
        <div className="flex h-18 shrink-0 items-center justify-between">
          <Logo onClick={onClose} />
          <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 grid size-11 place-items-center">
            <X aria-hidden className="size-6" strokeWidth={1.5} />
          </button>
        </div>

        <m.nav
          aria-label="Mobile"
          className="flex-1 pt-6"
          initial="hidden"
          animate="shown"
          transition={{ staggerChildren: 0.05, delayChildren: 0.1 }}
        >
          <ul>
            {links.map((item) => (
              <m.li key={item.href} variants={itemVariants}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={path === item.href ? "page" : undefined}
                  className="block py-1.5 font-display text-[2.1rem] leading-tight aria-[current=page]:text-gold"
                >
                  {item.label}
                </Link>
              </m.li>
            ))}
          </ul>
          <m.div variants={itemVariants} className="mt-7 border-t border-cream/20 pt-6">
            <p className="text-sm text-cream/65">Wedding services</p>
            <ul className="mt-2">
              {services.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={onClose}
                    aria-current={path === child.href ? "page" : undefined}
                    className="flex min-h-11 items-center text-[1.05rem] aria-[current=page]:text-gold"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        </m.nav>

        <div className="mt-8 grid gap-3">
          <ButtonLink href="/contact-us" onClick={onClose}>Book Your Car</ButtonLink>
          <div className="flex flex-wrap gap-x-8">
            {site.whatsapp && <WhatsAppLink label="WhatsApp" className="inline-flex min-h-11 items-center gap-2.5" />}
            {phoneUrl && (
              <a href={phoneUrl} className="inline-flex min-h-11 items-center gap-2.5">
                <Phone aria-hidden className="size-4.5" strokeWidth={1.6} /> Call Now
              </a>
            )}
          </div>
        </div>
      </div>
    </m.dialog>
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeLuxe } },
};
