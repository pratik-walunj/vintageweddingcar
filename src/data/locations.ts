import type { Photo } from "./photos";

export type ServiceLocation = {
  slug: string;
  city: string;
  state: string;
  metaDescription: string;
  /** Genuinely local copy. Do not reuse the same text with the city swapped. */
  intro: string;
  /** Local knowledge: venues you have served, access tips, seasonal advice. */
  notes: { title: string; text: string }[];
  photo: Photo;
};

/**
 * Add a city ONLY if the business really operates there. Each entry creates
 * /locations/<slug>, a footer link and a sitemap entry. While this list is
 * empty, no location pages exist. Example:
 *
 * {
 *   slug: "your-city",
 *   city: "Your City",
 *   state: "State",
 *   metaDescription: "…",
 *   intro: "…",
 *   notes: [{ title: "…", text: "…" }],
 *   photo: photos.palaceGateUdaipur,
 * }
 */
export const locations: ServiceLocation[] = [];
