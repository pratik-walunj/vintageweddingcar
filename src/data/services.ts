import { photos, type Photo } from "./photos";
import type { Faq } from "./faqs";
import type { EnquiryInput } from "@/lib/enquiry";

/** The seven services shown on the homepage. */
export type ServiceHighlight = { title: string; text: string; href: string; photo: Photo };

export const serviceHighlights: ServiceHighlight[] = [
  {
    title: "Bride & Groom Grand Entry",
    text: "The doors open, the music lifts and every eye turns to you.",
    href: "/bride-groom-entry",
    photo: photos.brideEntryFloralCanopy,
  },
  {
    title: "Vintage Wedding Car Rental",
    text: "Chrome, curves and character for a day worth remembering.",
    href: "/wedding-car-rental",
    photo: photos.creamClassicFloralBonnet,
  },
  {
    title: "Royal Baraat Transportation",
    text: "A groom’s procession with presence, rhythm and room for everyone.",
    href: "/baraat-transportation",
    photo: photos.groomCarriageFireworks,
  },
  {
    title: "Wedding Guest Pickup & Drop",
    text: "From the station platform to the mandap, without the guesswork.",
    href: "/wedding-guest-transportation",
    photo: photos.coachGuestsSeated,
  },
  {
    title: "Luxury Family Transportation",
    text: "Unhurried, comfortable travel for the people who matter most.",
    href: "/luxury-wedding-transportation",
    photo: photos.familyCelebratingCouple,
  },
  {
    title: "Wedding Event Transportation",
    text: "Haldi, sangeet, ceremony and reception, planned as one journey.",
    href: "/luxury-wedding-transportation#every-event",
    photo: photos.coupleThreeDecoratedCars,
  },
  {
    title: "Pre-Wedding Photoshoot Car Rental",
    text: "A beautiful car, an open road and a story only you two can tell.",
    href: "/wedding-car-rental#pre-wedding-photoshoots",
    photo: photos.coupleClassicCarArchedWindows,
  },
];

export type ServicePage = {
  slug: string;
  name: string;
  navText: string;
  metaTitle: string;
  metaDescription: string;
  og: string;
  heading: string;
  lead: string;
  heroPhoto: Photo;
  heroPosition?: string;
  opening: { heading: string; text: string };
  stories: { id?: string; heading: string; text: string; photo: Photo; link?: { label: string; href: string } }[];
  checklist: { heading: string; items: { title: string; text: string }[] };
  /** Slugs from cars.ts */
  cars: string[];
  faqs: Faq[];
  /** Pre-selected event type in the enquiry form. */
  eventType: EnquiryInput["eventType"];
};

export const services: ServicePage[] = [
  {
    slug: "wedding-car-rental",
    name: "Wedding Car Rental",
    navText: "Vintage and luxury cars for the day",
    metaTitle: "Vintage Wedding Car Rental in India | Vintage Wedding Car",
    metaDescription:
      "Vintage and classic wedding car rental for ceremonies, receptions and pre-wedding photoshoots. Share your date and city to request a quote.",
    og: "rental",
    heading: "Vintage Wedding Car Rental",
    lead: "A car chosen for how it makes you feel, and how you will remember it.",
    heroPhoto: photos.groomLuxuryClassicSunset,
    heroPosition: "60% 80%",
    opening: {
      heading: "The car is part of the story",
      text: "Long after the flowers have faded, there is the photograph of you stepping out of that car. We help you choose one that belongs in the picture: right for your venue, your outfits and the mood of the day.",
    },
    stories: [
      {
        heading: "Find the character that suits you",
        text: "A cream vintage beside a heritage façade. A classic saloon wearing marigolds. A luxury car under hotel lights. Begin with your setting and colours, and the right style becomes much easier to see.",
        photo: photos.marigoldGarlandClassic,
        link: { label: "See the collection", href: "/our-vintage-cars" },
      },
      {
        id: "pre-wedding-photoshoots",
        heading: "Pre-wedding photoshoots",
        text: "A classic car gives you something to lean on, laugh in and drive away with. Tell us your location, start time and the look you have in mind, and we will talk through a suitable car and the hours you need.",
        photo: photos.coupleForestRoadRedCar,
      },
    ],
    checklist: {
      heading: "What shapes your quote",
      items: [
        { title: "Date and hours", text: "When the car should arrive, and when you expect to release it." },
        { title: "Places and distance", text: "Pickup, venue, any stops in between and the return." },
        { title: "Type of car", text: "The category you like, with a second choice if you have one." },
        { title: "Decoration", text: "Fresh flowers, ribbons, or a clean car with nothing added." },
      ],
    },
    cars: ["vintage-classic-cars", "royal-luxury-cars", "wedding-convertible-cars"],
    faqs: [
      { question: "Can we hire a car for only a few hours?", answer: "Tell us the hours you have in mind when you enquire. Minimum hire periods depend on the car, the date and the distance, and will be stated in your quote." },
      { question: "Can we see the car before booking?", answer: "Ask for current photographs of the specific car, or whether a viewing can be arranged. We recommend knowing exactly which car you are booking before you confirm." },
      { question: "Can we drive the car ourselves?", answer: "Please ask with your enquiry. Vintage cars in particular need familiar hands, so plan on a driver unless your quote says otherwise." },
    ],
    eventType: "Wedding ceremony",
  },
  {
    slug: "bride-groom-entry",
    name: "Bride & Groom Entry",
    navText: "The moment everyone waits for",
    metaTitle: "Bride & Groom Entry Car Rental | Vintage Wedding Car",
    metaDescription:
      "Plan a memorable bride and groom entry with a vintage, luxury or convertible wedding car. Get help with timing, décor and your venue approach.",
    og: "entry",
    heading: "Bride & Groom Entry Cars",
    lead: "Sixty seconds, every eye on you. Make them beautiful.",
    heroPhoto: photos.brideEntryFloralCanopy,
    heroPosition: "50% 45%",
    opening: {
      heading: "An entrance is a small piece of theatre",
      text: "The car slows. Phones rise. Somebody’s grandmother starts to cry. A wonderful entry feels effortless because the details behind it were settled early: where the car stops, which door opens and when the music begins.",
    },
    stories: [
      {
        heading: "Arriving together",
        text: "An open car lets guests see both of you and gives petals somewhere to land. A closed luxury car keeps the surprise until the door opens. Both are lovely, so choose the reveal you want.",
        photo: photos.newlywedsGreenConvertible,
        link: { label: "Explore convertibles", href: "/our-vintage-cars/wedding-convertible-cars" },
      },
      {
        heading: "Her moment, his moment",
        text: "Planning two entrances? We can discuss one car making two journeys or a pair of cars that complement each other, depending on your venues and timings.",
        photo: photos.brideProcessionFloralArch,
      },
    ],
    checklist: {
      heading: "Settle these before the day",
      items: [
        { title: "The stopping point", text: "Mark exactly where the car halts, with space for the outfit on the correct side." },
        { title: "The cue", text: "Agree who signals the DJ, the photographer and the driver." },
        { title: "The surface", text: "Grass, gravel and ramps can be awkward for low classic cars." },
        { title: "Venue permission", text: "Ask whether cars may enter the lawn and whether cold pyros are allowed nearby." },
      ],
    },
    cars: ["wedding-convertible-cars", "vintage-classic-cars", "royal-luxury-cars"],
    faqs: [
      { question: "Can the car drive right up to the stage?", answer: "That depends on your venue’s access, ground and rules. Ask your venue manager, share a few photographs of the route with us, and we can discuss what is practical." },
      { question: "Can we decorate the car to match our theme?", answer: "Share your colours and reference images with your enquiry. Decoration is discussed per car, since some finishes need extra care." },
      { question: "How long should we plan for the entry?", answer: "The drive-in itself is brief, but allow time for positioning, photographs and stepping out comfortably. Your planner and photographer can help set the exact window." },
    ],
    eventType: "Bride or groom entry",
  },
  {
    slug: "baraat-transportation",
    name: "Baraat Transportation",
    navText: "A procession with presence",
    metaTitle: "Baraat Car Rental & Transportation | Vintage Wedding Car",
    metaDescription:
      "Baraat transportation for the groom and his guests, from a decorated vintage or luxury car to SUVs and coaches. Plan your procession with us.",
    og: "baraat",
    heading: "Royal Baraat Transportation",
    lead: "The dhol is ready. So is the groom’s ride.",
    heroPhoto: photos.groomDecoratedCarNight,
    heroPosition: "50% 33%",
    opening: {
      heading: "Bring the whole street to its feet",
      text: "A baraat is joyful, loud and never quite on schedule, and that is the beauty of it. The travel behind it should be the calm part: one striking car for the groom, and an easy way for everyone else to arrive, dance and get home.",
    },
    stories: [
      {
        heading: "A centrepiece for the groom",
        text: "An open vintage car, a flower-covered luxury car or a tall SUV each creates a different kind of arrival. Tell us the route and the style of your procession, and we can suggest what will suit it.",
        photo: photos.marigoldWireWheel,
        link: { label: "View vintage cars", href: "/our-vintage-cars/vintage-classic-cars" },
      },
      {
        heading: "Room for every baraati",
        text: "Give guests one clear assembly point, then split travel between family cars and group vehicles. Elders can ride ahead while the dancers take their time.",
        photo: photos.groomSherwaniDecoratedCar,
        link: { label: "Plan guest travel", href: "/wedding-guest-transportation" },
      },
    ],
    checklist: {
      heading: "Plan the procession",
      items: [
        { title: "Route and permissions", text: "Check local rules for processions, road use, music and closing times." },
        { title: "Assembly point", text: "Choose somewhere with parking, shade and space for the band." },
        { title: "Pace", text: "Tell us how far the groom’s car will move at walking speed." },
        { title: "The return", text: "Decide how guests get back once the celebration ends." },
      ],
    },
    cars: ["vintage-classic-cars", "luxury-suvs", "premium-guest-transportation"],
    faqs: [
      { question: "Can a vintage car move slowly with the procession?", answer: "Walking pace over a long route can be hard on an older car. Share the distance and expected duration so we can advise whether to use it for the full route or the final approach." },
      { question: "Can we request cars for the groom’s family too?", answer: "Yes, you can request several vehicles in one enquiry. Include the number of people and where they are travelling from." },
      { question: "Who arranges procession permission?", answer: "Requirements differ by city. Ask your planner or venue who is responsible, and confirm it before fixing your route." },
    ],
    eventType: "Baraat",
  },
  {
    slug: "wedding-guest-transportation",
    name: "Wedding Guest Transportation",
    navText: "Pickups, shuttles and returns",
    metaTitle: "Wedding Guest Transportation Services | Vintage Wedding Car",
    metaDescription:
      "Wedding guest transportation for airport and station pickups, hotel transfers and venue shuttles. Send your guest count and schedule for a quote.",
    og: "guests",
    heading: "Wedding Guest Transportation",
    lead: "Hospitality begins well before the welcome drink.",
    heroPhoto: photos.coachGuestsSeated,
    heroPosition: "50% 60%",
    opening: {
      heading: "Let every guest feel expected",
      text: "Someone’s train is early. Someone else is lost outside the wrong gate. Planned transport gives guests one simple answer to “how do we get there?”, and gives your family its evening back.",
    },
    stories: [
      {
        heading: "Arrivals from near and far",
        text: "Send us flight and train timings as they firm up. Grouping guests by arrival window and hotel keeps waiting short and makes sensible use of every vehicle.",
        photo: photos.panoramicCoachInterior,
        link: { label: "View group vehicles", href: "/our-vintage-cars/premium-guest-transportation" },
      },
      {
        heading: "Between hotel, haldi and hall",
        text: "When events run across two or three venues, a simple shuttle plan works better than dozens of separate cabs. We can discuss timings around your schedule rather than a fixed route.",
        photo: photos.haldiPetalsFamily,
      },
    ],
    checklist: {
      heading: "A list that makes planning easy",
      items: [
        { title: "Who is coming", text: "Group sizes, with a note for elders, children and wheelchair users." },
        { title: "When they arrive", text: "Flight, train or road arrival times, even if provisional." },
        { title: "Where they stay", text: "Hotel names and the number of guests at each." },
        { title: "One contact", text: "A family member or planner who can make decisions on the day." },
      ],
    },
    cars: ["premium-guest-transportation", "luxury-suvs", "premium-sedans"],
    faqs: [
      { question: "How many vehicles will we need?", answer: "It depends on arrival times and distances as much as guest numbers. Share your list and we can suggest a starting mix, which you can adjust as RSVPs come in." },
      { question: "Can guest numbers change later?", answer: "Let us know as early as you can. Changes depend on what is available for your date and may alter the quote." },
      { question: "Can you help with a destination wedding?", answer: "Tell us the destination and the nearest airport or station. We will confirm whether we can support that location before you plan around it." },
    ],
    eventType: "Guest transportation",
  },
  {
    slug: "luxury-wedding-transportation",
    name: "Luxury Wedding Transportation",
    navText: "Every event, planned together",
    metaTitle: "Luxury Wedding Transportation in India | Vintage Wedding Car",
    metaDescription:
      "Luxury wedding transportation for couples and families across every event, from haldi to reception. Plan all your wedding cars in one enquiry.",
    og: "luxury",
    heading: "Luxury Wedding Transportation",
    lead: "One considered plan, from the first haldi to the final goodbye.",
    heroPhoto: photos.whiteLuxuryRibbon,
    heroPosition: "50% 62%",
    opening: {
      heading: "Luxury is never having to ask where the car is",
      text: "A wedding is many journeys happening at once. Bringing them into one plan means the couple, both families and their guests each have the right car, and nobody is making phone calls during the pheras.",
    },
    stories: [
      {
        heading: "For the people beside you",
        text: "Parents who have hosted for days. Grandparents who need a gentle step in. Cousins carrying the gifts. Tell us who is travelling, and we will talk through cars that suit each of them.",
        photo: photos.familyCelebratingCouple,
        link: { label: "See premium sedans", href: "/our-vintage-cars/premium-sedans" },
      },
      {
        id: "every-event",
        heading: "Every event, one schedule",
        text: "The haldi can be relaxed and the reception grand. Mix categories across the celebration so each event has its own mood, with all the movements on a single, shareable timetable.",
        photo: photos.coupleMandapCeremony,
      },
    ],
    checklist: {
      heading: "Build your transport plan",
      items: [
        { title: "Map the events", text: "List each function with its venue, start time and expected finish." },
        { title: "Name the key passengers", text: "Couple, parents and elders first. Everyone else fits around them." },
        { title: "Choose the showpiece", text: "Decide which arrival deserves the most memorable car." },
        { title: "Add breathing room", text: "Wedding traffic, photographs and hugs all take longer than planned." },
      ],
    },
    cars: ["royal-luxury-cars", "premium-sedans", "luxury-suvs"],
    faqs: [
      { question: "Can we book different cars for different events?", answer: "Yes, request them together. Choose “Multiple events” in the form and list each function with its date, so availability can be checked as a whole." },
      { question: "Can our wedding planner enquire for us?", answer: "Yes. Planners and event companies are welcome to enquire on a couple’s behalf. Please share the schedule and tell us who will approve the final plan." },
      { question: "Can you suggest a package?", answer: "Share your events, guest count and preferred cars. We will use those details to discuss a plan for your wedding rather than a one-size package." },
    ],
    eventType: "Multiple events",
  },
];

export function getService(slug: string) {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}
