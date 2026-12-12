// Oppenhaus browse categories: one setting per stay, any number of experiences.
export type Category = { slug: string; label: string; kind: "setting" | "experience"; blurb: string };

export const SETTINGS: Category[] = [
  { slug: "city", label: "City", kind: "setting", blurb: "Nairobi and its edges" },
  { slug: "lakes-countryside", label: "Lakes & Countryside", kind: "setting", blurb: "Tilisi, Tigoni and Naivasha" },
  { slug: "beach", label: "Beach", kind: "setting", blurb: "Diani, Watamu and the coast" },
  { slug: "safari", label: "Safari", kind: "setting", blurb: "Laikipia and the Mara" },
  { slug: "mountain", label: "Mountain", kind: "setting", blurb: "Mount Kenya and the highlands" },
];

export const EXPERIENCES: Category[] = [
  { slug: "historic", label: "Historic", kind: "experience", blurb: "Houses and lodges with a past" },
  { slug: "sustainable", label: "Sustainable", kind: "experience", blurb: "Eco, community and conservation" },
  { slug: "family-friendly", label: "Family Friendly", kind: "experience", blurb: "Room for everyone" },
  { slug: "work-long-stays", label: "Work & Long Stays", kind: "experience", blurb: "Invoiced stays of a month or more" },
  { slug: "food-farm", label: "Food & Farm", kind: "experience", blurb: "Kitchens, farms and good tables" },
  { slug: "private-exclusive", label: "Private & Exclusive", kind: "experience", blurb: "Whole homes and villas to yourselves" },
  { slug: "design-led", label: "Design-led", kind: "experience", blurb: "Places shaped by their design" },
  { slug: "culture", label: "Culture", kind: "experience", blurb: "Stays rooted in local life" },
  { slug: "offbeat", label: "Offbeat", kind: "experience", blurb: "Unusual places to wake up" },
];

export const ALL_CATEGORIES = [...SETTINGS, ...EXPERIENCES];
export const categoryBySlug = (slug: string) => ALL_CATEGORIES.find((c) => c.slug === slug);
