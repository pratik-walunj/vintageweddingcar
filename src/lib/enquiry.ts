import { z } from "zod";
import { carCategoryOptions } from "@/data/car-options";
import { site } from "./site";

export const eventTypes = [
  "Wedding ceremony",
  "Bride or groom entry",
  "Baraat",
  "Reception",
  "Guest transportation",
  "Pre-wedding photoshoot",
  "Multiple events",
  "Other",
] as const;

/** Today's date in India as YYYY-MM-DD, whatever the visitor's or server's timezone. */
export const todayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/**
 * Accepts a 10-digit Indian mobile (optionally with 0 / 91 / +91), or any
 * international number written with a leading +. Returns E.164, or null.
 */
export function normalisePhone(value: string): string | null {
  if (/[^\d\s()+.-]/.test(value)) return null;
  const compact = value.replace(/[^\d+]/g, "");
  const indian = compact.match(/^(?:\+91|91|0)?([6-9]\d{9})$/);
  if (indian) return `+91${indian[1]}`;
  if (compact.startsWith("+91")) return null;
  return /^\+[1-9]\d{7,14}$/.test(compact) ? compact : null;
}

const PHONE_ERROR = "Enter a valid 10-digit mobile number, or include the country code (e.g. +44).";

const phone = z.string().trim().transform((value, ctx) => {
  const result = normalisePhone(value);
  if (!result) {
    ctx.addIssue({ code: "custom", message: value ? PHONE_ERROR : "Enter your mobile number." });
    return z.NEVER;
  }
  return result;
});

const optionalPhone = z.string().trim().transform((value, ctx) => {
  if (!value) return "";
  const result = normalisePhone(value);
  if (!result) {
    ctx.addIssue({ code: "custom", message: PHONE_ERROR });
    return z.NEVER;
  }
  return result;
});

const isRealDate = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const weddingDate = z.string().superRefine((value, ctx) => {
  const fail = (message: string) => ctx.addIssue({ code: "custom", message });
  if (!isRealDate(value)) return fail("Choose your wedding date.");
  const today = todayInIndia();
  if (value < today) return fail("That date has passed. Choose a future date.");
  if (Number(value.slice(0, 4)) > Number(today.slice(0, 4)) + 3) return fail("Choose a date within the next three years.");
});

const carValues = carCategoryOptions.map((option) => option.value);

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name.").max(80, "Use 80 characters or fewer."),
  mobile: phone,
  whatsapp: optionalPhone,
  email: z.union([z.literal(""), z.email("Enter a valid email address.").max(120)]),
  weddingDate,
  weddingCity: z.string().trim().min(2, "Enter the wedding city.").max(80, "Use 80 characters or fewer."),
  pickup: z.string().trim().max(160, "Use 160 characters or fewer."),
  destination: z.string().trim().max(160, "Use 160 characters or fewer."),
  carCategory: z.string().refine((value) => carValues.includes(value), "Choose a car category."),
  vehicles: z.coerce
    .number<string | number>("Enter how many vehicles you need.")
    .int("Enter a whole number.")
    .min(1, "Enter at least 1 vehicle.")
    .max(100, "For more than 100 vehicles, add the details below."),
  eventType: z.enum(eventTypes, "Choose an event type."),
  requirements: z.string().trim().max(1500, "Use 1,500 characters or fewer."),
  /** Honeypot. Real visitors never see or fill this. */
  company: z.string().max(200),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export const carLabel = (value: string) =>
  carCategoryOptions.find((option) => option.value === value)?.label ?? value;

/** Labelled answers, leaving out anything the visitor left blank. */
function enquiryRows(enquiry: Enquiry) {
  const rows: [string, string | number][] = [
    ["Name", enquiry.fullName],
    ["Mobile", enquiry.mobile],
    ["WhatsApp", enquiry.whatsapp],
    ["Email", enquiry.email],
    ["Wedding date", enquiry.weddingDate],
    ["Wedding city", enquiry.weddingCity],
    ["Pickup", enquiry.pickup],
    ["Destination", enquiry.destination],
    ["Car category", carLabel(enquiry.carCategory)],
    ["Vehicles", enquiry.vehicles],
    ["Event", enquiry.eventType],
    ["Requirements", enquiry.requirements],
  ];
  return rows.filter(([, value]) => value !== "");
}

/** Plain-text version of an enquiry for WhatsApp. */
export function enquiryMessage(enquiry: Enquiry) {
  return [
    "Hello, I would like a quote for wedding cars.",
    "",
    ...enquiryRows(enquiry).map(([label, value]) => `${label}: ${value}`),
  ].join("\n");
}

export type SendResult = "sent" | "rate_limited" | "failed";

/**
 * Emails an enquiry through Web3Forms, straight from the browser (its free plan
 * does not accept server-side requests). Reports "sent" only when it confirms.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<SendResult> {
  // FormData keeps this a simple request, so the browser sends no CORS preflight.
  const body = new FormData();
  body.set("access_key", site.web3formsKey);
  body.set("subject", `Wedding car enquiry: ${enquiry.fullName}, ${enquiry.weddingCity}, ${enquiry.weddingDate}`);
  body.set("from_name", `${site.name} website`);
  for (const [label, value] of enquiryRows(enquiry)) {
    // Lower-case "email" also becomes the reply-to address.
    body.set(label === "Email" ? "email" : label, String(value));
  }
  if (enquiry.company) body.set("botcheck", enquiry.company);

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
      signal: AbortSignal.timeout(20_000),
    });
    if (response.status === 429) return "rate_limited";
    const result: { success?: boolean } | null = await response.json().catch(() => null);
    return response.ok && result?.success === true ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
