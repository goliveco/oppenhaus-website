export type Rates = { fromNight?: number; weekendNight?: number; peakNight?: number; cleaning?: number; corporateFrom?: number };
export type TitleText = { title: string; text: string };

export type Property = {
  name: string;
  slug: string;
  status: "published" | "comingSoon";
  collection: "residences" | "signature";
  setting: string;
  experiences: string[];
  location: string;
  tagline: string;
  summary: string;
  facts: { bedrooms?: number; bathrooms?: number; beds?: string; sleeps?: number; maxGuests?: number };
  audiences: TitleText[];
  rooms: TitleText[];
  amenities: string[];
  estateAmenities: string[];
  rates: Rates;
  rules: string[];
  faqs: { q: string; a: string }[];
  heroImageUrl: string;
  gallery: { url: string; alt: string }[];
  bookingUrl?: string;
  ownership: "owned" | "partner";
  partnerName?: string;
  unavailable: { from: string; to: string }[];
  seoDescription?: string;
};

export type Post = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  publishedAt: string;
  heroImageUrl: string;
  sections: { heading: string; text: string }[];
  body?: unknown[];
};

export type Settings = {
  heroHeadline: string;
  heroSubline: string;
  heroVideoUrl: string;
  heroPosterUrl: string;
  phones: { name: string; number: string; dial: string }[];
  whatsapp: string;
  email: string;
};
