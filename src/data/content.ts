/** "Why choose us". Keep only promises the business can stand behind. */
export const features = [
  { icon: "car", title: "Elegant Vintage & Luxury Cars", text: "Chosen for presence, character and how they photograph." },
  { icon: "chauffeur", title: "Professional Chauffeur Service", text: "Someone else at the wheel, so you can simply enjoy the ride." },
  { icon: "flower", title: "Beautiful Wedding Car Decoration", text: "Florals and ribbons discussed around your colours and your car." },
  { icon: "guests", title: "Comfortable Guest Transportation", text: "Travel for family and friends, planned around their arrivals." },
  { icon: "schedule", title: "Reliable Event Coordination", text: "Timings and stops agreed in advance with you or your planner." },
  { icon: "personal", title: "Personalized Wedding Transportation", text: "A plan shaped by your events, not picked from a price list." },
] as const;

export type Testimonial = { quote: string; name: string; detail: string; placeholder: boolean };

/**
 * PLACEHOLDERS ONLY. These samples are shown in development with a visible
 * label. Production builds leave out anything with `placeholder: true`, and the
 * section disappears until a real review is added.
 * Publish a review only with the customer's permission, then set it to false.
 */
export const testimonials: Testimonial[] = [
  { quote: "Sample review. Replace this with a customer’s own words about their arrival, the car and how the day felt.", name: "Customer name", detail: "Event, city", placeholder: true },
  { quote: "Sample review. A short comment about planning and communication would work well here.", name: "Customer name", detail: "Event, city", placeholder: true },
  { quote: "Sample review. A parent or wedding planner could describe how guests were looked after.", name: "Customer name", detail: "Event, city", placeholder: true },
];

export const visibleTestimonials = testimonials.filter(
  (item) => !item.placeholder || process.env.NODE_ENV === "development",
);
