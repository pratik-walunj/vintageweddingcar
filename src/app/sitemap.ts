import type { MetadataRoute } from "next";
import { cars } from "@/data/cars";
import { locations } from "@/data/locations";
import { services } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/our-vintage-cars",
    ...cars.map(({ slug }) => `/our-vintage-cars/${slug}`),
    ...services.map(({ slug }) => `/${slug}`),
    ...locations.map(({ slug }) => `/locations/${slug}`),
    "/gallery",
    "/about-us",
    "/contact-us",
    "/faqs",
    "/privacy-policy",
    "/terms-and-conditions",
  ].map((path) => ({ url: absoluteUrl(path) }));
}
