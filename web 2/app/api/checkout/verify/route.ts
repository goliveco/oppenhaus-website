import { supabaseAdmin } from "@/lib/supabase/server";
import { verifyTransaction } from "@/lib/paystack";

// Called by the success page after Paystack redirects back with ?reference=…
// Verifies the charge with Paystack's API and activates the subscription.
// (The webhook does the same server-to-server — this covers the immediate
// user-facing confirmation without waiting for webhook delivery.)
export async function POST(request: Request) {
  const { reference } = (await request.json().catch(() => ({}))) as { reference?: string };
  if (!reference) return Response.json({ error: "Missing reference" }, { status: 400 });

  try {
    const tx = await verifyTransaction(reference);
    if (tx.status !== "success") {
      return Response.json({ ok: false, status: tx.status });
    }

    const userId = tx.metadata?.user_id;
    const plan = tx.metadata?.plan === "expert" ? "expert" : "seeker";
    if (userId) {
      const admin = supabaseAdmin();
      const periodEnd = new Date();
      periodEnd.setDate(periodEnd.getDate() + 31);
      await admin.from("subscriptions").upsert(
        {
          user_id: userId,
          plan,
          status: "active",
          paystack_reference: tx.reference,
          paystack_customer_code: tx.customer?.customer_code ?? null,
          current_period_end: periodEnd.toISOString(),
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,plan" }
      );
    }

    return Response.json({ ok: true, plan });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Verification failed" }, { status: 502 });
  }
}
