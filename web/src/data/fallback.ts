// Content used when Sanity is unreachable at build time. Mirrors the Sanity documents.
import type { Property, Post, Settings } from "../lib/types";

export const settings: Settings = {
  heroHeadline: "We are Oppenhaus.",
  heroSubline: "A collection of independent spaces and stays, rooted in place, people and purpose.",
  heroVideoUrl: "/hero.mp4",
  heroPosterUrl: "/hero-poster.jpg",
  phones: [
    { name: "Bookings", number: "0720 975 909", dial: "+254720975909" },
    { name: "Bookings (alt)", number: "0722 981 271", dial: "+254722981271" },
  ],
  whatsapp: "254720975909",
  email: "",
};

export const properties: Property[] = [
  {
    name: "Altura",
    slug: "altura",
    status: "published",
    ownership: "owned",
    unavailable: [{ from: "2026-12-12", to: "2027-01-12" }],
    collection: "residences",
    setting: "lakes-countryside",
    experiences: ["family-friendly", "work-long-stays"],
    location: "Maisha Mapya, Tilisi, off Limuru Road",
    tagline: "A three-bedroom home in Tilisi, ready when you land.",
    summary:
      "A fully furnished three-bedroom home off Limuru Road, with room for a visiting family, a project team or a month-long stay. Looked after by the Oppenhaus team.",
    facts: { bedrooms: 3, bathrooms: 2, beds: "1 queen and 2 single beds", sleeps: 4, maxGuests: 6 },
    audiences: [
      { title: "Working nearby", text: "Invoiced to your company, with monthly corporate rates." },
      { title: "Family coming home", text: "Room for everyone and a kitchen for proper meals." },
      { title: "Staying longer", text: "The longer you stay, the lower the nightly rate." },
    ],
    rooms: [
      { title: "Living and dining", text: "Sofa set, TV and a dining table for six." },
      { title: "Kitchen", text: "Fridge, microwave, cooker, kettle and washing machine." },
      { title: "Master bedroom", text: "Queen bed and its own bathroom." },
      { title: "Bedrooms 2 and 3", text: "A single bed and a wardrobe in each." },
    ],
    estateAmenities: ["Pool", "Gym", "Multipurpose court", "Clubhouse"],
    amenities: ["Wi-Fi", "Full kitchen", "Washing machine", "TV", "Dining for six"],
    rates: { fromNight: 8500, weekendNight: 10000, peakNight: 11000, cleaning: 3000, corporateFrom: 120000 },
    rules: [
      "Check-in from 2:00 pm, check-out by 12:00 noon.",
      "Stays of 28+ nights: KSh 10,000 refundable utilities deposit; electricity and water above KSh 8,000 a month at cost.",
      "Pets only with written approval.",
      "No extra beds; guests above 4 bring their own bedding or use the corner sofa.",
    ],
    faqs: [
      { q: "How do I pay?", a: "In full when you confirm, by M-Pesa PayBill or bank transfer to Stanbic Bank. Details are on your invoice." },
      { q: "Is housekeeping included?", a: "The home is cleaned before you arrive. During your stay we can put you in touch with trusted local housekeepers, at about KSh 1,200 a visit." },
      { q: "Can you invoice my company?", a: "Yes. Corporate stays are invoiced to the company, with a lease and receipts for every stay." },
      { q: "What if I need to cancel?", a: "Short stays get a full refund if you cancel 14 days or more before check-in (30 days in peak season). Stays of 28 nights or more get a full refund 30 days or more before check-in. See the Cancellation Policy for the full terms." },
      { q: "Can I book from abroad?", a: "Yes. Request your dates online, and pay by bank transfer once your hosts confirm the price." },
    ],
    heroImageUrl: "https://cdn.sanity.io/images/8qtwgpk4/production/5026c1ea83eb28c6429b09c262e4ab5c2d621435-560x373.webp",
    gallery: [
      { url: "https://cdn.sanity.io/images/8qtwgpk4/production/f66d7d127c27442fa2933f3fcf2c5e1bcb2785bc-560x373.webp", alt: "Altura master bedroom" },
      { url: "https://cdn.sanity.io/images/8qtwgpk4/production/dcd1b8c2afd236c4d9652a760bb67d55c8757767-560x373.webp", alt: "Altura kitchen" },
      { url: "https://cdn.sanity.io/images/8qtwgpk4/production/eff2ba8a01e705e96322075050f49a6b2697afc2-640x427.webp", alt: "Altura bathroom" },
    ],
    seoDescription: "Altura is a furnished three-bedroom home in Tilisi, off Limuru Road. Nightly from KSh 8,500, corporate from KSh 120,000 a month.",
  },
];

export const posts: Post[] = [
  {
    title: "Tea, coffee and waterfalls: things to do around Limuru",
    slug: "things-to-do-around-limuru",
    category: "Guide",
    excerpt: "Tea farms you can walk through, coffee from bean to cup, gardens, horses and waterfalls, all within easy reach of Altura.",
    publishedAt: "2026-12-12",
    heroImageUrl: "",
    sections: [
      { heading: "Why Limuru", text: "Limuru and Tigoni sit high above Nairobi, among some of Kenya's oldest tea estates. Many farms open their gates to visitors. Call ahead before you go; most tours need booking at least a day in advance." },
    ],
  },
  {
    title: "48 Hours Around Tilisi",
    slug: "48-hours-around-tilisi",
    category: "Guide",
    excerpt: "Arrive Friday evening, leave Sunday feeling you've had a week off.",
    publishedAt: "2026-12-12",
    heroImageUrl: "",
    sections: [
      { heading: "Friday evening", text: "Settle in at Altura. Shop at Naivas Tilisi, or order dinner from a local cook your hosts can recommend." },
      { heading: "Saturday", text: "Breakfast, then a walk in Tigoni's tea country. Lunch somewhere slow, an afternoon farm visit, and dinner out." },
      { heading: "Sunday", text: "A slow breakfast at home, then Two Rivers or Rosslynn Riviera on the way back into the city." },
    ],
  },
];
