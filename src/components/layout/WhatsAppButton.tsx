import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappUrl } from "@/lib/site";

/** Floating button on every page. Hidden until a WhatsApp number is configured. */
export function WhatsAppButton() {
  const href = whatsappUrl();
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 grid size-14 place-items-center rounded-full bg-[#128c7e] text-white shadow-[0_14px_30px_-10px_rgb(25_25_25/0.55)] ring-1 ring-cream/40 transition-transform duration-500 ease-luxe hover:scale-108 sm:right-7 sm:bottom-7"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
