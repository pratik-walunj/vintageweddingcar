"use client";

import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, Menu, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import { easeLuxe } from "@/components/motion/easing";
import { buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import type { NavItem } from "@/data/navigation";
import { phoneUrl, whatsappUrl } from "@/lib/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const subscribeToScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

const isActive = (item: NavItem, path: string) =>
  item.children
    ? item.children.some((child) => child.href === path)
    : path === item.href || (item.href !== "/" && path.startsWith(`${item.href}/`));

type NavbarProps = { items: NavItem[]; photoHeroPaths: string[] };

export function Navbar({ items, photoHeroPaths }: NavbarProps) {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const scrolled = useSyncExternalStore(subscribeToScroll, () => window.scrollY > 40, () => false);
  const solid = scrolled || !photoHeroPaths.includes(path);
  const whatsapp = whatsappUrl();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 px-2 pt-2 transition-colors duration-500 ease-luxe sm:px-4 sm:pt-3 ${
        solid ? "text-charcoal [--logo-accent:var(--color-gold-ink)]" : "text-cream"
      }`}
    >
      <div className={`mx-auto flex h-16 max-w-[86rem] items-center justify-between gap-3 rounded-full pr-2.5 pl-4 transition-[background-color,box-shadow] duration-500 ease-luxe sm:pl-6 lg:h-18 xl:pr-3 xl:pl-8 ${solid ? "bg-cream shadow-nav" : ""}`}>
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-4 text-[0.88rem] font-medium xl:gap-8 xl:text-[0.92rem]">
            {items.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <ServicesMenu item={item} path={path} />
                ) : (
                  <Link href={item.href} aria-current={path === item.href ? "page" : undefined} className={navLinkClass(isActive(item, path))}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)" className="hidden size-11 place-items-center transition-opacity hover:opacity-70 sm:grid lg:hidden xl:grid">
              <WhatsAppIcon className="size-5" />
            </a>
          )}
          {phoneUrl && (
            <a href={phoneUrl} aria-label="Call now" className="hidden size-11 items-center justify-center gap-2 text-[0.92rem] font-semibold transition-opacity hover:opacity-70 min-[22rem]:inline-flex lg:w-9 xl:w-auto xl:px-2">
              <Phone aria-hidden className="size-4.5" strokeWidth={1.6} />
              <span className="hidden xl:inline">Call Now</span>
            </a>
          )}
          <Link href="/contact-us" className={buttonClass("gold", "ml-1 hidden! min-h-12! px-5! xl:ml-2 xl:px-6! py-2! whitespace-nowrap sm:inline-flex!")}>
            Book Your Car
          </Link>
          <button type="button" onClick={() => setMenuOpen(true)} aria-label="Open menu" aria-haspopup="dialog" className="grid size-11 place-items-center lg:hidden">
            <Menu aria-hidden className="size-6" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <AnimatePresence>{menuOpen && <MobileMenu items={items} path={path} onClose={closeMenu} />}</AnimatePresence>
    </header>
  );
}

const navLinkClass = (active: boolean) =>
  `relative inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-500 after:ease-luxe hover:after:scale-x-100 ${
    active ? "after:scale-x-100" : "after:scale-x-0"
  }`;

function ServicesMenu({ item, path }: { item: NavItem; path: string }) {
  const [open, setOpen] = useState(false);
  const hovering = useRef(false);

  return (
    <div
      className="relative"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        hovering.current = false;
        setOpen(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <button type="button" aria-expanded={open} onClick={() => setOpen(hovering.current || !open)} className={navLinkClass(isActive(item, path))}>
        {item.label}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={1.6} />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3, ease: easeLuxe }}
            className="absolute top-full -left-6 w-88 pt-3"
          >
            <ul className="rounded-card bg-cream p-2.5 text-charcoal shadow-[0_30px_60px_-30px_rgb(25_25_25/0.45)]">
              {item.children?.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={() => setOpen(false)}
                    aria-current={path === child.href ? "page" : undefined}
                    className="block rounded-[1.25rem] px-5 py-3 transition-colors hover:bg-beige/60 aria-[current=page]:bg-beige/60"
                  >
                    <span className="block font-display text-xl leading-tight font-semibold">{child.label}</span>
                    <span className="text-sm text-stone">{child.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
