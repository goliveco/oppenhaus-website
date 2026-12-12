// Price calculator for Oppenhaus-owned spaces. Mirrors the published rate rules:
// weeknight / weekend & public holiday / peak rates, cleaning once per stay,
// extra guests above the standard occupancy, long-stay discounts and the
// utilities deposit for stays of 28 nights or more.
import type { Rates } from "./types";

export type Range = { from: string; to: string }; // to = first date guests can check in again
export type QuoteInput = { arrive: string; depart: string; adults: number; children: number; rates: Rates; unavailable: Range[]; sleeps?: number; maxGuests?: number; today?: string };
export type Quote = {
  ok: boolean;
  error?: string;
  nights: number;
  counts: { week: number; weekend: number; peak: number };
  nightsTotal: number;
  discountPct: number;
  discount: number;
  extraGuests: number;
  extraCost: number;
  cleaning: number;
  total: number;
  deposit: number;
  avgNight: number;
  peakStay: boolean;
};

export const EXTRA_GUEST_NIGHT = 1000;
export const UTILITIES_DEPOSIT = 10000;

const pad = (n: number) => String(n).padStart(2, "0");
export const iso = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
export const parseDate = (s: string): Date | null => {
  if (!s) return null;
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m) return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); // dd/mm/yyyy
  if (m) return new Date(Date.UTC(+m[3], +m[2] - 1, +m[1]));
  return null;
};
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000);

// Western Easter Sunday (anonymous Gregorian algorithm).
function easter(y: number): Date {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(y, month - 1, day));
}

// Kenyan public holidays with fixed dates, plus Good Friday and Easter Monday.
function isHoliday(d: Date): boolean {
  const md = `${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
  if (["01-01", "05-01", "06-01", "10-10", "10-20", "12-12", "12-25", "12-26"].includes(md)) return true;
  const e = easter(d.getUTCFullYear());
  return iso(d) === iso(addDays(e, -2)) || iso(d) === iso(addDays(e, 1));
}

// Peak season: 15 December to 5 January, Good Friday to Easter Monday, and August.
export function isPeak(d: Date): boolean {
  const m = d.getUTCMonth() + 1, day = d.getUTCDate();
  if ((m === 12 && day >= 15) || (m === 1 && day <= 5)) return true;
  if (m === 8) return true;
  const e = easter(d.getUTCFullYear());
  return d >= addDays(e, -2) && d <= addDays(e, 1);
}

export function longStayDiscount(nights: number): number {
  if (nights >= 90) return 40;
  if (nights >= 28) return 35;
  if (nights >= 7) return 10;
  return 0;
}

/** First date (on or after `from`) not inside a blocked range. */
export function firstFree(from: Date, unavailable: Range[]): Date {
  let d = from;
  for (let guard = 0; guard < 50; guard++) {
    const hit = unavailable.find((r) => { const a = parseDate(r.from), b = parseDate(r.to); return a && b && d >= a && d < b; });
    if (!hit) return d;
    d = parseDate(hit.to)!;
  }
  return d;
}

export function quote(q: QuoteInput): Quote {
  const empty: Quote = { ok: false, nights: 0, counts: { week: 0, weekend: 0, peak: 0 }, nightsTotal: 0, discountPct: 0, discount: 0, extraGuests: 0, extraCost: 0, cleaning: 0, total: 0, deposit: 0, avgNight: 0, peakStay: false };
  const a = parseDate(q.arrive), b = parseDate(q.depart);
  const today = parseDate(q.today || iso(new Date()))!;
  if (!a || !b) return { ...empty, error: "Choose your check-in and check-out dates." };
  if (a < today) return { ...empty, error: "Check-in can't be in the past." };
  if (b <= a) return { ...empty, error: "Check-out must be after check-in." };
  const nights = Math.round((b.getTime() - a.getTime()) / 86400000);
  if (nights > 365) return { ...empty, error: "For stays longer than a year, please contact us for a lease." };

  const guests = (q.adults || 0) + (q.children || 0);
  const sleeps = q.sleeps ?? 4, max = q.maxGuests ?? sleeps;
  if (guests < 1) return { ...empty, error: "Add at least one guest." };
  if (guests > max) return { ...empty, error: `This space sleeps up to ${max} guests.` };

  for (let i = 0; i < nights; i++) {
    const n = addDays(a, i);
    const hit = q.unavailable.find((r) => { const s = parseDate(r.from), e = parseDate(r.to); return s && e && n >= s && n < e; });
    if (hit) {
      const next = firstFree(n, q.unavailable);
      return { ...empty, nights, error: `Not available for these dates. The first available check-in is ${fmtDate(iso(next))}.` };
    }
  }

  const r = q.rates;
  const week = r.fromNight ?? 0, wkend = r.weekendNight ?? week, peak = r.peakNight ?? wkend;
  const counts = { week: 0, weekend: 0, peak: 0 };
  let nightsTotal = 0, hasWeekendNight = false;
  for (let i = 0; i < nights; i++) {
    const n = addDays(a, i);
    const dow = n.getUTCDay(); // 5 Fri, 6 Sat
    if (dow === 5 || dow === 6) hasWeekendNight = true;
    if (isPeak(n)) { counts.peak++; nightsTotal += peak; }
    else if (dow === 5 || dow === 6 || isHoliday(n)) { counts.weekend++; nightsTotal += wkend; }
    else { counts.week++; nightsTotal += week; }
  }
  if (hasWeekendNight && nights < 2) return { ...empty, nights, error: "Weekend stays need at least 2 nights." };

  const discountPct = longStayDiscount(nights);
  const discount = Math.round((nightsTotal * discountPct) / 100);
  const extraGuests = Math.max(0, guests - sleeps);
  const extraCost = extraGuests * EXTRA_GUEST_NIGHT * nights;
  const cleaning = r.cleaning ?? 0;
  const total = nightsTotal - discount + extraCost + cleaning;
  const deposit = nights >= 28 ? UTILITIES_DEPOSIT : 0;
  return { ok: true, nights, counts, nightsTotal, discountPct, discount, extraGuests, extraCost, cleaning, total, deposit, avgNight: Math.round(total / nights), peakStay: counts.peak > 0 };
}

export const ksh = (n: number) => `KSh ${Math.round(n).toLocaleString("en-GB")}`;
export function fmtDate(s: string) {
  const d = parseDate(s);
  return d ? d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : s;
}
