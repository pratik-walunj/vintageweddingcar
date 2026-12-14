import { photos, type Photo } from "./photos";

/** An individual car you actually operate. Add these to a category's `vehicles`. */
export type Vehicle = {
  name: string;
  /** e.g. "4 guests" */
  seats?: string;
  colour?: string;
  description: string;
  photo: Photo;
};

export type CarCategory = {
  slug: string;
  name: string;
  /** One line, used on cards. */
  summary: string;
  metaTitle: string;
  metaDescription: string;
  og: string;
  intro: string;
  photo: Photo;
  heroPosition?: string;
  detailPhoto: Photo;
  idealFor: string[];
  /** Practical points to settle before choosing this category. */
  goodToKnow: { title: string; text: string }[];
  relatedService: { label: string; href: string };
  /**
   * Your real fleet. Leave empty until a car is confirmed as yours to offer:
   * the page then invites visitors to ask what is available for their date.
   */
  vehicles: Vehicle[];
};

export const cars: CarCategory[] = [
  {
    slug: "vintage-classic-cars",
    name: "Vintage Classic Cars",
    summary: "Sweeping fenders, chrome and old-world romance for an heirloom entrance.",
    metaTitle: "Vintage Classic Wedding Cars for Rent | Vintage Wedding Car",
    metaDescription:
      "Arrive in a vintage classic car with chrome details and old-world character. Enquire about classic wedding car rental for your date and city.",
    og: "cars",
    intro:
      "A vintage car turns heads before the doors even open. Its curves, brightwork and slower pace suit an entrance that guests will want to watch, and a portrait you will want to frame.",
    photo: photos.decoratedVintageOrangeWheels,
    heroPosition: "50% 78%",
    detailPhoto: photos.marigoldWireWheel,
    idealFor: ["Bride and groom entry", "Ceremonial arrivals", "Couple portraits", "Heritage venues"],
    goodToKnow: [
      { title: "Best over short distances", text: "Older cars are happiest at a gentle pace. Consider travelling by modern car and changing to the vintage near the venue." },
      { title: "Check the cabin with your outfit", text: "Classic cabins can be compact. Tell us about a full lehenga, a long veil or a tall safa so we can talk through the right shape." },
      { title: "Plan for the weather", text: "Open cars need a fallback for rain and strong afternoon sun. Share your timings and we will discuss one with you." },
    ],
    relatedService: { label: "Wedding Car Rental", href: "/wedding-car-rental" },
    vehicles: [],
  },
  {
    slug: "royal-luxury-cars",
    name: "Royal Luxury Cars",
    summary: "Stately presence and a serene cabin, made for the centre of attention.",
    metaTitle: "Royal Luxury Wedding Cars for Rent | Vintage Wedding Car",
    metaDescription:
      "Make a stately wedding arrival in a luxury car with real presence. Ask about luxury wedding car rental for your ceremony or reception.",
    og: "luxury",
    intro:
      "Some entrances call for quiet grandeur. A flagship luxury car brings commanding proportions outside and calm within, so you step out composed, unhurried and ready for the cameras.",
    photo: photos.whiteLuxuryRibbon,
    heroPosition: "50% 62%",
    detailPhoto: photos.groomLuxuryClassicSunset,
    idealFor: ["Reception arrivals", "The couple’s exit", "Hotel and palace venues", "Parents of the couple"],
    goodToKnow: [
      { title: "Enquire early for peak dates", text: "Distinctive cars are limited, and popular wedding dates overlap. An early enquiry gives you more choice." },
      { title: "Ask about decoration", text: "Flowers on premium paintwork need careful fixing. Share your florist’s plan with us before the day." },
      { title: "Measure the porch", text: "These are long, wide cars. Let us know about narrow gates or a low porch at your venue." },
    ],
    relatedService: { label: "Luxury Wedding Transportation", href: "/luxury-wedding-transportation" },
    vehicles: [],
  },
  {
    slug: "premium-sedans",
    name: "Premium Sedans",
    summary: "Polished, comfortable and discreet, from first ceremony to last farewell.",
    metaTitle: "Premium Wedding Sedans for Rent | Vintage Wedding Car",
    metaDescription:
      "Premium sedan rental for weddings: an elegant, comfortable choice for couples, parents and close family. Enquire with your date and city.",
    og: "contact",
    intro:
      "A premium sedan is the elegant all-rounder. It looks right at the hotel porch, rides comfortably between ceremonies and gives close family a composed way to travel all day.",
    photo: photos.blackSedanOpenDoor,
    heroPosition: "50% 70%",
    detailPhoto: photos.coupleThreeDecoratedCars,
    idealFor: ["Parents and grandparents", "Travel between venues", "Airport arrivals", "Minimal decoration"],
    goodToKnow: [
      { title: "Plan luggage separately", text: "Wedding outfits and gift boxes take more room than expected. Tell us what is travelling with each passenger." },
      { title: "Matching cars", text: "If you would like several cars in one colour, mention it in your first enquiry so it can be checked together." },
      { title: "One car, many stops", text: "List every stop, including the salon and the temple, so the quote reflects the real day." },
    ],
    relatedService: { label: "Luxury Wedding Transportation", href: "/luxury-wedding-transportation" },
    vehicles: [],
  },
  {
    slug: "luxury-suvs",
    name: "Luxury SUVs",
    summary: "Commanding outside, generous within, and made for a confident convoy.",
    metaTitle: "Luxury SUVs for Weddings & Baraats | Vintage Wedding Car",
    metaDescription:
      "Luxury SUV rental for weddings, baraats and family travel, with space for full outfits. Share your date, city and group size for a quote.",
    og: "baraat",
    intro:
      "When the family travels together, space matters. Luxury SUVs offer easy access in heavy outfits, room for several generations and a strong, unified look when they arrive in convoy.",
    photo: photos.blackLuxurySuv,
    heroPosition: "50% 45%",
    detailPhoto: photos.groomSherwaniDecoratedCar,
    idealFor: ["Baraat convoys", "Families with children", "Farmhouse and resort venues", "Longer road journeys"],
    goodToKnow: [
      { title: "Count comfort, not seats", text: "Lehengas and sherwanis take space. Fewer guests per car makes a noticeably better journey." },
      { title: "Sunroof entrances", text: "Standing through a sunroof is only suitable when a car is stationary and the venue permits it." },
      { title: "Order of the convoy", text: "Decide who travels in which car beforehand. It keeps departures calm and on time." },
    ],
    relatedService: { label: "Baraat Transportation", href: "/baraat-transportation" },
    vehicles: [],
  },
  {
    slug: "wedding-convertible-cars",
    name: "Wedding Convertible Cars",
    summary: "Open skies, flying petals and the whole celebration in view.",
    metaTitle: "Convertible Wedding Cars for Rent | Vintage Wedding Car",
    metaDescription:
      "Open-top convertible cars for bride and groom entries, wedding exits and photoshoots. Check availability for your wedding date and city.",
    og: "gallery",
    intro:
      "With the roof down, the journey becomes part of the party. A convertible lets guests shower you with petals, gives photographers an open view and makes the final farewell feel cinematic.",
    photo: photos.newlywedsBouquetConvertible,
    heroPosition: "50% 55%",
    detailPhoto: photos.convertibleDashboardBouquet,
    idealFor: ["Newlywed exits", "Golden-hour photographs", "Pre-wedding shoots", "Lakeside and coastal venues"],
    goodToKnow: [
      { title: "Hair, veil and wind", text: "Keep the open-top stretch short and slow, and ask your stylist to secure the dupatta or veil." },
      { title: "Choose your light", text: "Early morning and the hour before sunset are kinder to both guests and photographs." },
      { title: "Keep a covered option", text: "During the monsoon, plan a closed car alongside. It protects the outfit and the schedule." },
    ],
    relatedService: { label: "Bride & Groom Entry", href: "/bride-groom-entry" },
    vehicles: [],
  },
  {
    slug: "premium-guest-transportation",
    name: "Premium Guest Transportation",
    summary: "Comfortable group travel that brings everyone to the celebration together.",
    metaTitle: "Wedding Guest Coaches & Group Vehicles | Vintage Wedding Car",
    metaDescription:
      "Group vehicles for wedding guests: station and airport pickups, hotel transfers and venue shuttles. Tell us your guest count for a quote.",
    og: "guests",
    intro:
      "Guests remember how they were looked after. Group vehicles keep friends and family together, take the worry out of directions and parking, and help every ceremony begin with the room full.",
    photo: photos.panoramicCoachInterior,
    heroPosition: "50% 60%",
    detailPhoto: photos.coachGuestsSeated,
    idealFor: ["Hotel to venue shuttles", "Airport and station pickups", "Destination weddings", "Late-night returns"],
    goodToKnow: [
      { title: "Start with a guest list", text: "Arrival times, group sizes and hotels matter more than the total headcount." },
      { title: "Check access roads", text: "Large coaches cannot reach every lane or haveli. Share the venue pin so the final stretch can be planned." },
      { title: "Plan the way home", text: "Two return timings, one early and one late, usually suit both elders and dancers." },
    ],
    relatedService: { label: "Wedding Guest Transportation", href: "/wedding-guest-transportation" },
    vehicles: [],
  },
];

export const getCar = (slug: string) => cars.find((car) => car.slug === slug);
