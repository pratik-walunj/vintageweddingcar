export type Faq = { question: string; answer: string };

/** Shown on the homepage and at the top of the FAQs page. */
export const mainFaqs: Faq[] = [
  { question: "How can I book a vintage wedding car?", answer: "Send us your wedding date, city, venue and the style of car you like, using the enquiry form or WhatsApp. We will reply about availability and pricing. A booking is only confirmed once you have approved a quote and received written confirmation from us." },
  { question: "Which cities do you provide services in?", answer: "Availability depends on the car, your date and your venue. Tell us your wedding city and we will confirm whether we can serve it before you make any plans around it." },
  { question: "Can I book a car for the bride and groom?", answer: "Yes. You can enquire about one car for a shared entrance or separate cars for the bride and the groom. Choose from vintage, luxury and convertible styles." },
  { question: "Do you provide wedding car decoration?", answer: "Decoration can be discussed with your enquiry. Share your colours and any reference pictures, and your quote will state what is included. If your own florist is decorating the car, tell us in advance." },
  { question: "Can I arrange transportation for wedding guests?", answer: "Yes. Tell us your guest count, hotels, arrival times and venues, and we can discuss a suitable mix of cars and group vehicles." },
  { question: "How early should I book?", answer: "As soon as your date and venue are fixed. Distinctive cars are limited, and popular wedding dates overlap. If your wedding is close, still ask: we can tell you what is available." },
  { question: "Can I request a customized wedding transport package?", answer: "Yes. Choose “Multiple events” in the enquiry form and describe each function. We will discuss the couple’s car, family travel and guest transport as one plan." },
];

export const moreFaqs: { heading: string; items: Faq[] }[] = [
  {
    heading: "Pricing and confirmation",
    items: [
      { question: "How much does it cost to rent a vintage wedding car?", answer: "It depends on the car, your date, the hours needed, the distance and any decoration. Share those details and we will prepare a quote for your wedding." },
      { question: "Does submitting the form confirm my booking?", answer: "No. The form sends us an enquiry. Nothing is reserved until you have agreed a quote and received written confirmation." },
      { question: "What if my wedding date changes?", answer: "Tell us as soon as you know. Whether the same car is free on the new date, and any cost involved, will depend on the terms in your written confirmation." },
    ],
  },
  {
    heading: "On the wedding day",
    items: [
      { question: "Can the car make more than one stop?", answer: "Yes, if the stops are part of the agreed plan. List places such as the salon, temple, home and venue when you enquire." },
      { question: "What happens if it rains?", answer: "Open cars are not suited to heavy rain. If your wedding falls in the monsoon, ask about a closed car or a covered alternative while planning." },
      { question: "Can we use the car for photographs?", answer: "Yes. Allow extra time in your schedule, and mention any separate photo location so that travel and hours are covered in the quote." },
    ],
  },
];
