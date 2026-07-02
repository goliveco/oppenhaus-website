import { supabaseServer } from "@/lib/supabase/server";

export interface SubscriptionState {
  userId: string | null;
  email: string | null;
  fullName: string | null;
  seekerActive: boolean;
  expertActive: boolean;
}

// Reads the signed-in user and their active subscriptions from the request cookies.
export async function getSubscriptionState(): Promise<SubscriptionState> {
  const empty: SubscriptionState = { userId: null, email: null, fullName: null, seekerActive: false, expertActive: false };
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return empty;

  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return empty;

  const { data: subs } = await supabase
    .from("subscriptions")
    .select("plan,status,current_period_end")
    .eq("user_id", user.id)
    .eq("status", "active");

  const now = Date.now();
  const active = (plan: string) =>
    (subs ?? []).some(
      (s) => s.plan === plan && (!s.current_period_end || new Date(s.current_period_end).getTime() > now)
    );

  return {
    userId: user.id,
    email: user.email ?? null,
    fullName: (user.user_metadata?.full_name as string) ?? null,
    seekerActive: active("seeker"),
    expertActive: active("expert"),
  };
}
