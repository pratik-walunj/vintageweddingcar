import { cars } from "./cars";
import { locations } from "./locations";
import { services } from "./services";

export type NavChild = { label: string; href: string; text: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Cars", href: "/our-vintage-cars" },
  {
    label: "Wedding Services",
    href: "/wedding-car-rental",
    children: services.map((service) => ({
      label: service.name,
      href: `/${service.slug}`,
      text: service.navText,
    })),
  },
  { label: "Gallery", href: "/gallery" },
  { label: "About Us", href: "/about-us" },
  { label: "Contact", href: "/contact-us" },
];

/** Pages that open with a full-bleed photograph, where the navbar starts transparent. */
export const photoHeroPaths = [
  "/",
  "/our-vintage-cars",
  "/gallery",
  "/about-us",
  ...locations.map((location) => `/locations/${location.slug}`),
  ...cars.map((car) => `/our-vintage-cars/${car.slug}`),
  ...services.map((service) => `/${service.slug}`),
];
