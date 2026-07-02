import { supabaseAdmin } from "@/lib/supabase/server";
import { isValidWebhookSignature } from "@/lib/paystack";

// Paystack server-to-server events. Configure the URL in Paystack:
// Settings → API Keys & Webhooks → Webhook URL → https://oppenhaus.com/api/paystack/webhook
export async function POST(request: Request) {
  const raw = await request.text();
  const signature = request.headers.get("x-paystack-signature");
  if (!(await isValidWebhookSignature(raw, signature))) {
    return new Response("Invalid signature", { status: 401 });
  }

  const event = JSON.parse(raw) as {
    event: string;
    data: {
      reference?: string;
      status?: string;
      paid_at?: string;
      customer?: { customer_code?: string; email?: string };
      metadata?: { user_id?: string; plan?: string };
      subscription_code?: string;
      next_payment_date?: string;
      plan?: { plan_code?: string };
    };
  };

  const admin = supabaseAdmin();
  const meta = event.data.metadata;
  const plan = meta?.plan === "expert" ? "expert" : "seeker";

  if (event.event === "charge.success" && meta?.user_id) {
    const periodEnd = new Date();
    periodEnd.setDate(periodEnd.getDate() + 31);
    await admin.from("subscriptions").upsert(
      {
        user_id: meta.user_id,
        plan,
        status: "active",
        paystack_reference: event.data.reference ?? null,
        paystack_customer_code: event.data.customer?.customer_code ?? null,
        current_period_end: event.data.next_payment_date ?? periodEnd.toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,plan" }
    );
  }

  if (event.event === "subscription.create" && meta?.user_id && event.data.subscription_code) {
    await admin
      .from("subscriptions")
      .update({ paystack_subscription_code: event.data.subscription_code, updated_at: new Date().toISOString() })
      .eq("user_id", meta.user_id)
      .eq("plan", plan);
  }

  if ((event.event === "subscription.disable" || event.event === "subscription.not_renew") && event.data.subscription_code) {
    await admin
      .from("subscriptions")
      .update({ status: "cancelled", updated_at: new Date().toISOString() })
      .eq("paystack_subscription_code", event.data.subscription_code);
  }

  return Response.json({ received: true });
}
