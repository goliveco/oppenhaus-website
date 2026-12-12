import { createClient } from "@sanity/client";
import * as fb from "../data/fallback";
import type { Property, Post, Settings } from "./types";

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID || "8qtwgpk4";
const dataset = import.meta.env.PUBLIC_SANITY_DATASET || "production";

export const BOOKING_URL = import.meta.env.PUBLIC_BOOKING_URL || "https://oppenhaus-stays.vercel.app";

const client = createClient({ projectId, dataset, apiVersion: "2025-02-19", useCdn: false, maxRetries: 0, timeout: 8000 } as any);

// Set SANITY_OFFLINE=1 to build from bundled content only.
const offline = import.meta.env.SANITY_OFFLINE === "1" || process.env.SANITY_OFFLINE === "1";

// Check Sanity once per build; if it can't be reached, every query uses the bundled content.
let reachable: Promise<boolean> | undefined;
function sanityReachable() {
  if (offline) return Promise.resolve(false);
  reachable ??= Promise.race([
    client.fetch("count(*[_type == 'siteSettings'])").then(() => true, () => false),
    new Promise<boolean>((res) => setTimeout(() => res(false), 8000)),
  ]);
  return reachable;
}
const cache = new Map<string, Promise<unknown>>();

// Fetch from Sanity; fall back to bundled content if Sanity is unreachable or empty.
function safeFetch<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  const key = query + JSON.stringify(params);
  if (!cache.has(key)) cache.set(key, doFetch(query, params, fallback));
  return cache.get(key) as Promise<T>;
}

async function doFetch<T>(query: string, params: Record<string, unknown>, fallback: T): Promise<T> {
  if (!(await sanityReachable())) return fallback;
  try {
    const res = await Promise.race([
      client.fetch<T>(query, params),
      new Promise<never>((_, rej) => setTimeout(() => rej(new Error("timeout")), 8000)),
    ]);
    if (res === null || res === undefined || (Array.isArray(res) && res.length === 0)) return fallback;
    return res;
  } catch {
    return fallback;
  }
}

const PROPERTY_FIELDS = `
  name, "slug": slug.current, status, collection, setting, "experiences": coalesce(experiences, []),
  location, tagline, summary, facts, "audiences": coalesce(audiences, []), "rooms": coalesce(rooms, []),
  "amenities": coalesce(amenities, []), "estateAmenities": coalesce(estateAmenities, []),
  rates, "rules": coalesce(rules, []), "faqs": coalesce(faqs, []),
  "heroImageUrl": coalesce(heroImage.asset->url, ""),
  "gallery": coalesce(gallery[]{ "url": asset->url, "alt": coalesce(alt, "") }, []),
  bookingUrl, seoDescription, "ownership": coalesce(ownership, "partner"), partnerName, "unavailable": coalesce(unavailable[]{from, to}, [])
`;

export const getProperties = () =>
  safeFetch<Property[]>(`*[_type == "property" && defined(slug.current)] | order(name asc){${PROPERTY_FIELDS}}`, {}, fb.properties);

export async function getProperty(slug: string) {
  const all = await getProperties();
  return all.find((p) => p.slug === slug);
}

export const getPosts = () =>
  safeFetch<Post[]>(
    `*[_type == "magazinePost" && defined(slug.current)] | order(publishedAt desc){
      title, "slug": slug.current, category, excerpt, publishedAt,
      "heroImageUrl": coalesce(heroImage.asset->url, ""), "sections": coalesce(sections, []), body
    }`,
    {},
    fb.posts,
  );

export const getSettings = () =>
  safeFetch<Settings>(
    `*[_type == "siteSettings"][0]{
      heroHeadline, heroSubline,
      "heroVideoUrl": coalesce(heroVideo.asset->url, "/hero.mp4"),
      "heroPosterUrl": coalesce(heroPoster.asset->url, "/hero-poster.jpg"),
      "phones": coalesce(phones, []), whatsapp, "email": coalesce(email, "")
    }`,
    {},
    fb.settings,
  );

export const ksh = (n?: number) => (typeof n === "number" ? `KSh ${n.toLocaleString("en-GB")}` : "");
