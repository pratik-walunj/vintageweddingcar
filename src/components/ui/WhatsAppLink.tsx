import { Mail } from "lucide-react";
import Link from "next/link";
import { whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

type WhatsAppLinkProps = {
  label: string;
  /** Used with the contact form until a WhatsApp number is configured. */
  fallbackLabel?: string;
  fallbackHref?: string;
  message?: string;
  className?: string;
};

export function WhatsAppLink({
  label,
  fallbackLabel = "Send an Enquiry",
  fallbackHref = "/contact-us",
  message,
  className,
}: WhatsAppLinkProps) {
  const href = whatsappUrl(message);
  if (!href) {
    return (
      <Link href={fallbackHref} className={className}>
        <Mail aria-hidden className="size-4.5 shrink-0" strokeWidth={1.6} />
        {fallbackLabel}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsAppIcon className="size-4.5 shrink-0" />
      {label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
