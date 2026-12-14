/**
 * Central business configuration. Contact details come from environment
 * variables (see .env.example); anything left empty is hidden, never faked.
 */
const clean = (value: string | undefined) => value?.trim() || null;
const digits = (value: string | undefined) => value?.replace(/\D/g, "") || null;

export const site = {
  name: "Vintage Wedding Car",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://vintageweddingcar.in").replace(/\/$/, ""),
  description:
    "Vintage and luxury wedding car rental in India for bride and groom entries, baraats, wedding guests and family travel.",
  whatsapp: digits(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  phone: clean(process.env.NEXT_PUBLIC_PHONE_NUMBER),
  email: clean(process.env.NEXT_PUBLIC_EMAIL),
  instagram: clean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  address: clean(process.env.NEXT_PUBLIC_ADDRESS),
  /** Web3Forms access key. Public by design: it only allows sending to the inbox it was created for. */
  web3formsKey: clean(process.env.NEXT_PUBLIC_WEB3FORMS_KEY) ?? "d3667cb5-db66-4041-b467-d0737b7dce43",
} as const;

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello, I am interested in booking a wedding car. Please share your available cars, pricing and booking details.";

/** Returns null until a WhatsApp number has been configured. */
export function whatsappUrl(message: string = DEFAULT_WHATSAPP_MESSAGE) {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : null;
}

export const phoneUrl = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : null;
