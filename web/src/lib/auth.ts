// Guest accounts (Supabase Auth: Google + email link) and booking-click lead logging.
// If PUBLIC_SUPABASE_URL / PUBLIC_SUPABASE_ANON_KEY are not set, accounts are off and
// booking links behave as normal links.
import type { SupabaseClient, Session } from "@supabase/supabase-js";

const URL_ = import.meta.env.PUBLIC_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.PUBLIC_SUPABASE_ANON_KEY as string | undefined;
export const authEnabled = Boolean(URL_ && KEY);

let clientPromise: Promise<SupabaseClient> | null = null;
export function getClient(): Promise<SupabaseClient> {
  if (!authEnabled) return Promise.reject(new Error("Accounts are not configured"));
  clientPromise ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(URL_!, KEY!, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: "pkce" } }),
  );
  return clientPromise;
}

export async function getSession(): Promise<Session | null> {
  if (!authEnabled) return null;
  const sb = await getClient();
  const { data } = await sb.auth.getSession();
  return data.session;
}

export type Pending = { url: string; property: string; name: string; owner: "owned" | "partner" | "general"; from: string };
const PENDING_KEY = "oppenhaus-pending-booking";

export function savePending(p: Pending) {
  try { sessionStorage.setItem(PENDING_KEY, JSON.stringify(p)); } catch {}
}
export function takePending(): Pending | null {
  try {
    const v = sessionStorage.getItem(PENDING_KEY);
    sessionStorage.removeItem(PENDING_KEY);
    return v ? JSON.parse(v) : null;
  } catch { return null; }
}

/** Adds an Oppenhaus reference so partners (and our booking site) can see where the guest came from. */
export function withReference(url: string, property: string): string {
  try {
    const u = new URL(url, location.origin);
    u.searchParams.set("utm_source", "oppenhaus");
    u.searchParams.set("utm_medium", "referral");
    u.searchParams.set("utm_campaign", property);
    u.searchParams.set("ref", "oppenhaus");
    return u.toString();
  } catch { return url; }
}

/** Records the lead (best effort) and sends the guest on to the booking page. */
export async function logAndGo(p: Pending) {
  const dest = withReference(p.url, p.property);
  try {
    const sb = await getClient();
    await Promise.race([
      sb.from("leads").insert({ property_slug: p.property, property_name: p.name, ownership: p.owner, destination_url: dest, referrer_page: p.from }),
      new Promise((r) => setTimeout(r, 2500)),
    ]);
  } catch {}
  location.href = dest;
}

export function callbackUrl() {
  return `${location.origin}/account?continue=1`;
}

export async function signInWithGoogle() {
  const sb = await getClient();
  await sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: callbackUrl() } });
}

export async function signInWithEmail(email: string) {
  const sb = await getClient();
  return sb.auth.signInWithOtp({ email, options: { emailRedirectTo: callbackUrl(), shouldCreateUser: true } });
}
